"use client";

import Script from "next/script";
import { useActionState, useState } from "react";
import { sendContactMessage } from "@/app/contact/actions";
import {
  CONTACT_BRANCHES,
  CONTACT_CATEGORIES,
  RECAPTCHA_ACTION,
  type ContactFormState,
  type ContactPrefill,
  type ContactProductsByCategory,
} from "@/app/contact/contact-options";

type Grecaptcha = {
  ready: (cb: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const initialState: ContactFormState = { status: "idle" };

/**
 * Gets a fresh reCAPTCHA v3 token. Tokens expire after two minutes and work once,
 * so this runs on every submit. Returns "" if the script hasn't loaded; the server
 * then rejects the message.
 */
function getRecaptchaToken(): Promise<string> {
  const grecaptcha = window.grecaptcha;
  if (!SITE_KEY || !grecaptcha) return Promise.resolve("");
  return new Promise((resolve) => {
    grecaptcha.ready(() => {
      grecaptcha
        .execute(SITE_KEY, { action: RECAPTCHA_ACTION })
        .then(resolve, () => resolve(""));
    });
  });
}

/** Adds a reCAPTCHA token to the form data, then calls the server action. */
async function submitWithRecaptcha(
  prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  formData.set("g-recaptcha-response", await getRecaptchaToken());
  return sendContactMessage(prevState, formData);
}

type ContactFormProps = {
  products: ContactProductsByCategory;
  /** Category label and product slug to preselect. */
  prefill?: ContactPrefill;
};

export default function ContactForm({ products, prefill }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(
    submitWithRecaptcha,
    initialState,
  );
  const [category, setCategory] = useState(prefill?.category ?? "");
  const [product, setProduct] = useState(prefill?.product ?? "");
  const productOptions = products[category] ?? [];

  // Clear the picks after a successful send, like the rest of the form.
  const [lastState, setLastState] = useState(state);
  if (state !== lastState) {
    setLastState(state);
    if (state.status === "success") {
      setCategory("");
      setProduct("");
    }
  }

  const fields = state.status === "error" ? state.fields : undefined;

  return (
    <form
      action={formAction}
      className="flex flex-col gap-2 flex-1"
      // Declarative WebMCP: lets an in-browser agent fill in this form for the
      // visitor, who still checks the reCAPTCHA and presses Send.
      toolname="request_quote"
      tooldescription="Request a quote or send an inquiry to Heijun Hotel Supply. Fill in the buyer's name, email, address, phone number, product category and branch; company, product and message are optional."
    >
      <label htmlFor="name" className="sr-only">Full name</label>
      <input
        id="name"
        name="name"
        toolparamdescription="Full name of the person asking"
        type="text"
        autoComplete="name"
        placeholder="Full Name"
        required
        maxLength={100}
        defaultValue={fields?.name}
        className="input"
      />

      <label htmlFor="email" className="sr-only">Email</label>
      <input
        id="email"
        name="email"
        toolparamdescription="Email address for the reply"
        type="email"
        autoComplete="email"
        placeholder="Email"
        required
        maxLength={200}
        defaultValue={fields?.email}
        className="input"
      />

      <label htmlFor="address" className="sr-only">Address</label>
      <input
        id="address"
        name="address"
        toolparamdescription="Business or delivery address"
        type="text"
        autoComplete="street-address"
        placeholder="Address"
        required
        maxLength={300}
        defaultValue={fields?.address}
        className="input"
      />

      <label htmlFor="company" className="sr-only">Company name</label>
      <input
        id="company"
        name="company"
        toolparamdescription="Company, hotel or resort name (optional)"
        type="text"
        autoComplete="organization"
        placeholder="Company Name"
        maxLength={200}
        defaultValue={fields?.company}
        className="input"
      />

      <label htmlFor="number" className="sr-only">Contact number</label>
      <input
        id="number"
        name="number"
        toolparamdescription="Contact phone number"
        type="tel"
        autoComplete="tel"
        placeholder="Contact Number"
        required
        maxLength={50}
        defaultValue={fields?.number}
        className="input"
      />

      <label htmlFor="category" className="sr-only">Product category</label>
      <select
        id="category"
        name="category"
        toolparamdescription="Product category, by its label as shown in the list"
        required
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
          setProduct("");
        }}
        className="input"
      >
        <option value="" disabled>
          Product Category
        </option>
        {CONTACT_CATEGORIES.map(({ label }) => (
          <option key={label} value={label}>
            {label}
          </option>
        ))}
      </select>

      <label htmlFor="product" className="sr-only">Product</label>
      <select
        id="product"
        name="product"
        toolparamdescription="Product slug within the chosen category (optional)"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        disabled={productOptions.length === 0}
        className="input disabled:cursor-not-allowed disabled:opacity-60"
      >
        <option value="">
          {category ? "Product (optional)" : "Product (choose a category first)"}
        </option>
        {productOptions.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      <label htmlFor="branch" className="sr-only">Branch nearest you</label>
      <select
        id="branch"
        name="branch"
        toolparamdescription="Branch nearest the buyer: Angeles City Branch or Boracay Branch"
        required
        defaultValue={fields?.branch ?? ""}
        className="input"
      >
        <option value="" disabled>
          Branch Nearest You
        </option>
        {CONTACT_BRANCHES.map(({ label }) => (
          <option key={label} value={label}>
            {label}
          </option>
        ))}
      </select>

      <label htmlFor="message" className="sr-only">Message</label>
      <textarea
        id="message"
        name="message"
        toolparamdescription="Details of the request: products, quantities, customization, delivery date (optional)"
        placeholder="Message"
        maxLength={5000}
        defaultValue={fields?.message}
        className="
          w-full
          min-h-50
          rounded-lg
          border
          border-gray-300
          bg-white
          p-4
          text-gray-900
          outline-none
          transition
          placeholder:text-gray-400
          focus:border-[#af821d]
          focus:ring-1
          focus:ring-[#af821d]
        "
      />

      {SITE_KEY && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`}
          strategy="afterInteractive"
        />
      )}

      {state.status !== "idle" && (
        <p
          role={state.status === "error" ? "alert" : "status"}
          className={`rounded-lg p-3 font-medium ${
            state.status === "success"
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="
          w-fit
          inline-block
          rounded-[5px]
          px-6.5
          py-3
          text-light
          bg-linear-to-r
          from-[#ee0000]
          via-[#b50202]
          to-[#ee0000]
          bg-[length:200%_auto]
          bg-left
          transition-all
          duration-500
          hover:bg-right
          active:bg-[hsla(0,100%,47%,0.6)]
          disabled:opacity-60
          disabled:cursor-wait
        "
      >
        {pending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
