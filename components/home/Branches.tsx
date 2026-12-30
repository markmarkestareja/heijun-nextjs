import Reveal from "@/components/motion/Reveal";
import { BRANCHES } from "@/lib/business";

/** Address, phone and map link for each branch. Edit the facts in lib/business.ts. */
export default function Branches() {
  return (
    <section className="flex flex-col gap-9 bg-ivory">
      <Reveal className="flex flex-col gap-2 text-center">
        <h2>Our Branches</h2>
        <p>Visit or call the branch nearest your property.</p>
      </Reveal>

      <div className="mx-auto grid w-full max-w-250 grid-cols-1 gap-7 lg:grid-cols-2">
        {BRANCHES.map((branch, index) => (
          <Reveal
            key={branch.slug}
            delay={index * 80}
            className="flex h-full flex-col gap-3 rounded-xl bg-light p-6 md:p-8"
          >
            <h3 className="text-[22px] font-bold md:text-[28px]">
              {branch.name}
            </h3>
            <p>{branch.addressText}</p>
            <ul className="flex flex-col gap-1 md:text-[18px]">
              {branch.phones.map((phone) => (
                <li key={phone.tel}>
                  <span>{phone.label}: </span>
                  <a href={`tel:${phone.tel}`} className="link-draw">
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-2">
              <a
                href={branch.mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-bronze underline underline-offset-4"
              >
                View {branch.name} on Google Maps
              </a>
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
