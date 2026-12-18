"use client";

import Script from "next/script";
import { useActionState, useEffect, useRef, useState } from "react";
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

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="size-4 shrink-0 text-gray-500 transition-transform group-open:rotate-180"
    >
      <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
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
  const [picked, setPicked] = useState<string[]>(
    prefill?.product ? [prefill.product] : [],
  );
  const productOptions = products[category] ?? [];

  // Close the product dropdown on a click outside it or on Escape.
  const productMenu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: Event) => {
      const menu = productMenu.current;
      if (!menu?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        menu.open = false;
        menu.querySelector("summary")?.focus();
      } else if (!menu.contains(e.target as Node)) {
        menu.open = false;
      }
    };
    // A click in the map iframe never reaches this document; the window loses focus instead.
    const closeOnBlur = () => {
      if (productMenu.current) productMenu.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    window.addEventListener("blur", closeOnBlur);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
      window.removeEventListener("blur", closeOnBlur);
    };
  }, []);

  const toggleProduct = (slug: string, checked: boolean) =>
    setPicked((prev) =>
      checked ? [...prev, slug] : prev.filter((p) => p !== slug),
    );

  // Clear the picks after a successful send, like the rest of the form.
  const [lastState, setLastState] = useState(state);
  if (state !== lastState) {
    setLastState(state);
    if (state.status === "success") {
      setCategory("");
      setPicked([]);
    }
  }

  const fields = state.status === "error" ? state.fields : undefined;

  return (
    <form
      action={formAction}
      className="flex flex-col gap-2 flex-1"
      // Declarative WebMCP: lets an in-browser agent fill in this form for the
      // visitor, who still presses Send.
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
          setPicked([]);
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

      {productOptions.length === 0 ? (
        <div
          aria-disabled="true"
          className="input flex cursor-not-allowed items-center justify-between opacity-60"
        >
          <span className="text-gray-400">
            {category ? "No products to choose for this category" : "Product (choose a category first)"}
          </span>
          <Chevron />
        </div>
      ) : (
        <details ref={productMenu} className="group relative">
          <summary className="input flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
            <span className={picked.length ? "" : "text-gray-400"}>
              {picked.length === 0
                ? "Product (optional, tick all that apply)"
                : picked.length === 1
                  ? productOptions.find((o) => o.value === picked[0])?.label
                  : `${picked.length} products selected`}
            </span>
            <Chevron />
          </summary>
          <div
            role="group"
            aria-label="Products"
            className="absolute inset-x-0 top-full z-20 mt-1 flex max-h-64 flex-col gap-2 overflow-y-auto rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-lg"
          >
            {productOptions.map(({ value, label }) => (
              <label
                key={value}
                className="flex cursor-pointer items-start gap-2 text-gray-900"
              >
                <input
                  type="checkbox"
                  name="product"
                  value={value}
                  toolparamdescription="Product slug within the chosen category (optional; tick several if needed)"
                  checked={picked.includes(value)}
                  onChange={(e) => toggleProduct(value, e.target.checked)}
                  className="mt-1 size-4 shrink-0 accent-[#af821d]"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </details>
      )}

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
