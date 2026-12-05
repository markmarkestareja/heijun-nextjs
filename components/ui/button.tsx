import Link from "next/link";

interface ButtonProps {
  link: string;
  label: string;
  addClass?: string;
}

export function ButtonPrimary({ link, label, addClass }: ButtonProps) {
  return (
    <Link
      href={link}
      className={`
              inline-block
              rounded-[5px]
              px-6.5
              py-3
              min-[744px]:text-[20px]
              text-light
              text-center
              bg-linear-to-r
              from-[#ee0000]
              via-[#b50202]
              to-[#ee0000]
              bg-size-[200%_100%]
              bg-left
              transition-all
              duration-500
              hover:bg-right
              hover:-translate-y-0.5
              hover:shadow-[0_12px_24px_-12px_rgba(181,2,2,0.7)]
              active:bg-[hsla(0,100%,47%,0.6)]
              ${addClass}
            `}
    >
      {label}
    </Link>
  );
}

export function ButtonSecondary({ link, label }: ButtonProps) {
  return (
    <Link
      href={link}
      className="
              inline-block
              rounded-[5px]
              px-6.5
              py-3
              min-[744px]:text-[20px]
              text-primary
              bg-light
              transition-all
              duration-300
              ease-in-out
              hover:bg-light-hover
              hover:-translate-y-0.5
              hover:shadow-[0_12px_24px_-14px_rgba(39,28,5,0.45)]
              active:bg-light-active
            "
    >
      {label}
    </Link>
  );
}
