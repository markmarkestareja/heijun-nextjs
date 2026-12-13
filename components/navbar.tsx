"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export type NavCategory = { title: string; href: string };

type NavbarProps = {
  /** Product categories for the "Our Products" menu. Passed in from the
      server layout so the product data stays out of the browser bundle. */
  categories: NavCategory[];
};

const linkClass =
  "link-draw text-[20px] font-normal text-[#704D00] hover:text-[#A87500]";

/* Ask for Quotation call-to-action: same red sweep-on-hover style as
   ButtonPrimary, as a plain Link so the mobile menu can close on click. */
const contactCtaClass =
  "inline-block rounded-full bg-linear-to-r from-[#ee0000] via-[#b50202] to-[#ee0000] bg-size-[200%_100%] bg-left text-center font-medium text-white transition-all duration-500 hover:bg-right hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-12px_rgba(181,2,2,0.7)] active:bg-[hsla(0,100%,47%,0.6)]";

export default function Navbar({ categories }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);

  const closeAll = () => {
    setMenuOpen(false);
    setProductsOpen(false);
    setMobileProductsOpen(false);
  };

  return (
    <nav className="absolute top-0 left-0 z-20 w-full bg-white/35 px-6 shadow-[0_4px_14px_-8px_rgba(112,77,0,0.18)] py-2 md:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Logo */}
        <Link href="/" aria-label="Heijun Hotel Supply & General Merchandise" className="relative h-15 w-32 lg:w-80">
          <Image
            src="/images/logo/heijun-hotel-supplies-general-merchandise.webp"
            alt="Heijun Hotel Supply & General Merchandise"
            fill
            sizes="(max-width: 1024px) 128px, 320px"
            className="object-contain object-left"
            loading="eager"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex">
          <Link href="/" className={linkClass}>
            Home
          </Link>

          <Link href="/about" className={linkClass}>
            About
          </Link>

          {/* Our Products: opens on hover, and on click or Enter for touch
              screens and keyboards. Escape or tabbing away closes it. */}
          <div
            ref={productsRef}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setProductsOpen(false);
            }}
            onBlur={(e) => {
              if (!productsRef.current?.contains(e.relatedTarget as Node)) {
                setProductsOpen(false);
              }
            }}
          >
            <button
              type="button"
              aria-expanded={productsOpen}
              aria-controls="products-menu"
              onClick={() => setProductsOpen((open) => !open)}
              className={`${linkClass} flex items-center gap-1 cursor-pointer`}
            >
              Our Products
              <ChevronDown
                aria-hidden="true"
                className={`size-4 transition-transform duration-300 ${productsOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* pt-3 bridges the gap so the menu stays open while the pointer
                moves down to it. */}
            <div
              id="products-menu"
              className={`absolute -right-4 top-full pt-3 transition-[opacity,translate,visibility] duration-300 ease-out ${
                productsOpen
                  ? "visible opacity-100 translate-y-0"
                  : "invisible opacity-0 -translate-y-1 pointer-events-none"
              }`}
            >
              <ul className="min-w-64 rounded-lg bg-white/95 p-2 shadow-xl ring-1 ring-black/5 backdrop-blur-md">
                {categories.map((category) => (
                  <li key={category.href}>
                    <Link
                      href={category.href}
                      onClick={closeAll}
                      className="block rounded-md px-4 py-2 text-[17px] text-[#704D00] transition-colors hover:bg-ivory hover:text-[#A87500] focus-visible:bg-ivory"
                    >
                      {category.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link href="/contact" className={`${contactCtaClass} whitespace-nowrap px-5 py-2 text-[18px]`}>
            Ask for Quotation
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/50 backdrop-blur-md md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mt-5 flex flex-col gap-4 rounded-2xl bg-white/80 p-6 backdrop-blur-md md:hidden">
          <Link
            href="/"
            onClick={closeAll}
            className="font-medium text-[#704D00]"
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={closeAll}
            className="font-medium text-[#704D00]"
          >
            About
          </Link>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              aria-expanded={mobileProductsOpen}
              aria-controls="mobile-products-menu"
              onClick={() => setMobileProductsOpen((open) => !open)}
              className="flex items-center justify-between font-medium text-[#704D00]"
            >
              Our Products
              <ChevronDown
                aria-hidden="true"
                className={`size-4 transition-transform duration-300 ${mobileProductsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {mobileProductsOpen && (
              <ul id="mobile-products-menu" className="flex flex-col gap-3 border-l border-[#704D00]/20 pl-4">
                {categories.map((category) => (
                  <li key={category.href}>
                    <Link
                      href={category.href}
                      onClick={closeAll}
                      className="text-[#704D00]"
                    >
                      {category.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link
            href="/contact"
            onClick={closeAll}
            className={`${contactCtaClass} mt-2 w-full py-2.5 text-[17px]`}
          >
            Ask for Quotation
          </Link>
        </div>
      )}
    </nav>
  );
}
