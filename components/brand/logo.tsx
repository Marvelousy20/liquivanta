import Link from "next/link";

type LogoProps = {
  href?: string;
  compact?: boolean;
};

export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="#101820" />
      <path
        d="M6.5 22.5C10 22.5 11.2 11 16 11C20.8 11 22 22.5 25.5 22.5"
        stroke="#79A9FF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M6.5 18.5C10.4 18.5 12.2 8.5 16 8.5C19.8 8.5 21.6 18.5 25.5 18.5"
        stroke="#70E6B2"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M16 8.5V24"
        stroke="#70E6B2"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="16" cy="8.5" r="1.6" fill="#70E6B2" />
    </svg>
  );
}

export function Logo({ href = "/", compact = false }: LogoProps) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5 text-text">
      <BrandMark />
      {compact ? (
        <span className="sr-only">Liquivanta</span>
      ) : (
        <span className="font-heading text-[1.05rem] font-semibold tracking-tight">
          Liquivanta
        </span>
      )}
    </Link>
  );
}
