"use server";

import * as Sentry from "@sentry/nextjs";
import { headers } from "next/headers";
import nodemailer from "nodemailer";
import {
  CONTACT_BRANCHES,
  CONTACT_CATEGORIES,
  RECAPTCHA_ACTION,
  type ContactFields,
  type ContactFormState,
} from "@/app/contact/contact-options";
import { getContactProducts } from "@/app/contact/contact-products";
import { buildInquiryEmail } from "@/lib/inquiry-email";

const LIMITS: Record<Exclude<keyof ContactFields, "products">, number> = {
  name: 100,
  email: 200,
  address: 300,
  company: 200,
  number: 50,
  category: 100,
  branch: 100,
  message: 5000,
};

/** More than any category has, so a real visitor never hits it. */
const MAX_PRODUCTS = 100;

const isDev = process.env.NODE_ENV === "development";

function readFields(formData: FormData): ContactFields {
  const get = (key: keyof typeof LIMITS) =>
    String(formData.get(key) ?? "").trim().slice(0, LIMITS[key]);
  const products = [
    ...new Set(
      formData
        .getAll("product")
        .map((v) => String(v).trim().slice(0, 200))
        .filter(Boolean),
    ),
  ].slice(0, MAX_PRODUCTS);

  return {
    name: get("name"),
    email: get("email"),
    address: get("address"),
    company: get("company"),
    number: get("number"),
    category: get("category"),
    products,
    branch: get("branch"),
    message: get("message"),
  };
}

function validate(fields: ContactFields): string | null {
  if (!fields.name || !fields.address || !fields.number) {
    return "Please fill in your name, address, and contact number.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return "Please enter a valid email address.";
  }
  if (!CONTACT_CATEGORIES.some((c) => c.label === fields.category)) {
    return "Please choose a product category.";
  }
  if (productNames(fields).length !== fields.products.length) {
    return "Please choose products from the list.";
  }
  if (!CONTACT_BRANCHES.some((b) => b.label === fields.branch)) {
    return "Please choose the branch nearest you.";
  }
  return null;
}

/** Scores run from 0.0 (very likely a bot) to 1.0 (very likely a person). Google suggests 0.5. */
const MIN_SCORE = Number(process.env.RECAPTCHA_MIN_SCORE ?? 0.5);

type SiteverifyResult = {
  success?: boolean;
  score?: number;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
};

/** Checks a reCAPTCHA v3 token with Google and requires a passing score. */
async function verifyRecaptcha(token: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;

  if (!secret) {
    // Lets you test the form locally before the keys are set up.
    if (isDev) {
      console.warn("[contact] RECAPTCHA_SECRET_KEY is not set; skipping the check in development.");
      return true;
    }
    console.error("[contact] RECAPTCHA_SECRET_KEY is not set.");
    return false;
  }

  if (!token) return false;

  try {
    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
      cache: "no-store",
    });
    const result = (await response.json()) as SiteverifyResult;

    if (result.success !== true) {
      console.warn("[contact] reCAPTCHA rejected the token:", result["error-codes"]);
      return false;
    }
    if (result.action !== RECAPTCHA_ACTION) {
      console.warn(`[contact] reCAPTCHA action mismatch: "${result.action}".`);
      return false;
    }
    if (typeof result.score !== "number" || result.score < MIN_SCORE) {
      console.warn(`[contact] reCAPTCHA score too low: ${result.score} (minimum ${MIN_SCORE}).`);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[contact] Could not reach reCAPTCHA:", err);
    Sentry.captureException(err, { tags: { feature: "contact-recaptcha" } });
    return false;
  }
}

/** Display names of the ticked products that belong to the chosen category. */
function productNames(fields: ContactFields): string[] {
  const options = getContactProducts()[fields.category] ?? [];
  return fields.products.flatMap((slug) => {
    const label = options.find((o) => o.value === slug)?.label;
    return label ? [label] : [];
  });
}

/** Strips line breaks so user input can't add extra email headers. */
function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ");
}

async function sendEmail(fields: ContactFields) {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    SMTP_FROM,
    CONTACT_TO_EMAIL,
    CONTACT_BCC_EMAIL,
  } = process.env;

  const { subject, html, text } = buildInquiryEmail({
    ...fields,
    products: productNames(fields),
  });

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO_EMAIL) {
    if (isDev) {
      console.warn("[contact] SMTP is not configured; printing the email instead of sending it.");
      console.info(`[contact] ${subject}\n${text}`);
      return;
    }
    throw new Error("SMTP_HOST, SMTP_USER, SMTP_PASS and CONTACT_TO_EMAIL must be set.");
  }

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: { name: "Heijun Website", address: SMTP_FROM || SMTP_USER },
    to: CONTACT_TO_EMAIL,
    bcc: CONTACT_BCC_EMAIL || undefined,
    replyTo: { name: oneLine(fields.name), address: oneLine(fields.email) },
    subject,
    text,
    html,
  });
}

export async function sendContactMessage(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // The form data and the response are left out on purpose: both hold personal details.
  return Sentry.withServerActionInstrumentation(
    "sendContactMessage",
    { headers: await headers() },
    () => handleContactMessage(formData),
  );
}

async function handleContactMessage(formData: FormData): Promise<ContactFormState> {
  const fields = readFields(formData);

  const error = validate(fields);
  if (error) {
    return { status: "error", message: error, fields };
  }

  const token = String(formData.get("g-recaptcha-response") ?? "");
  if (!(await verifyRecaptcha(token))) {
    return {
      status: "error",
      message:
        "We couldn't confirm you're not a robot. Please try again, or call or email us using the details below.",
      fields,
    };
  }

  try {
    await sendEmail(fields);
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    Sentry.captureException(err, { tags: { feature: "contact-email" } });
    return {
      status: "error",
      message:
        "Sorry, we couldn't send your message right now. Please call or email us using the details below.",
      fields,
    };
  }

  return {
    status: "success",
    message: "Thank you! Your message has been sent. We'll get back to you soon.",
  };
}
