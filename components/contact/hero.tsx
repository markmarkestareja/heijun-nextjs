import "./hero.css";
import { Suspense } from "react";
import ContactForm from "./ContactForm";
import ContactFormFromUrl from "./ContactFormFromUrl";
import { getContactProducts } from "@/app/contact/contact-products";

export default function ContactHero() {
  const products = getContactProducts();

  return (
    <section className="bg-(image:--gradient)">
      <div className="flex flex-col gap-6 pt-20">
        <div className="flex flex-col gap-4">
          <h1 className="hero-in-soft">What Can We Help You With?</h1>
          <p className="hero-in" style={{ "--d": "150ms" } as React.CSSProperties}>
            If you have any inquiries about Heijun Hotel Supplies & General
            Merchandise, please feel free to fill out the form or call or email
            us at the information provided below.
          </p>
        </div>

        <div
          className="flex flex-col lg:flex-row gap-2 items-stretch hero-in"
          style={{ "--d": "300ms" } as React.CSSProperties}
        >
          {/* The fallback keeps the form in the prerendered HTML; the URL's picks apply once it loads. */}
          <Suspense fallback={<ContactForm products={products} />}>
            <ContactFormFromUrl products={products} />
          </Suspense>

          <div className="flex flex-1">
            <iframe
              aria-label="Google Maps location of Heijun Hotel Supply General Merchandise in Angeles City, Philippines"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.927534510325!2d120.57791697496054!3d15.162323885393294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f3000fcf5f8d%3A0x8eb939621e1bd4fd!2sHeiJun%20Hotel%20Supply%20General%20Merchandise!5e0!3m2!1sen!2sph!4v1787560051170!5m2!1sen!2sph"
              width="600"
              height="450"
              className="border-0 w-full h-full rounded-lg"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
