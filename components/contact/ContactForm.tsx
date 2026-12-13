"use client";

import Script from "next/script";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendContactMessage } from "@/app/contact/actions";
import {
  CONTACT_BRANCHES,
  CONTACT_CATEGORIES,
  type ContactFormState,
  type ContactPrefill,
  type ContactProductsByCategory,
} from "@/app/contact/contact-options";

type Grecaptcha = {
  ready: (cb: () => void) => void;
  render: (el: HTMLElement, options: { sitekey: string }) => number;
  reset: (widgetId?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const initialState: ContactFormState = { status: "idle" };

type ContactFormProps = {
  products: ContactProductsByCategory;
  /** Category label and product slug to preselect. */
  prefill?: ContactPrefill;
};

export default function ContactForm({ products, prefill }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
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
  const captchaRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);

  const renderCaptcha = () => {
    const el = captchaRef.current;
    const grecaptcha = window.grecaptcha;
    if (!SITE_KEY || !el || !grecaptcha || widgetId.current !== null) return;
    grecaptcha.ready(() => {
      if (widgetId.current === null && el.childElementCount === 0) {
        widgetId.current = grecaptcha.render(el, { sitekey: SITE_KEY });
      }
    });
  };

  // The script may already be loaded when coming back to this page.
  useEffect(() => {
    renderCaptcha();
  }, []);

  // A reCAPTCHA answer can only be used once, so clear it after each attempt.
  useEffect(() => {
    if (state.status !== "idle" && widgetId.current !== null) {
      window.grecaptcha?.reset(widgetId.current);
    }
  }, [state]);

  const fields = state.status === "error" ? state.fields : undefined;

  return (
    <form action={formAction} className="flex flex-col gap-2 flex-1">
      <label htmlFor="name" className="sr-only">Full name</label>
      <input
        id="name"
        name="name"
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
        <>
          <Script
            src="https://www.google.com/recaptcha/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={renderCaptcha}
          />
          <div ref={captchaRef} />
        </>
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
