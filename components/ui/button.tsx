import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const variants = {
  primary:
    "bg-mint text-mint-ink hover:bg-[#8aedc1] disabled:bg-mint/40 disabled:text-mint-ink/70",
  secondary:
    "border border-border bg-transparent text-text hover:border-mint/50 hover:bg-elevated disabled:opacity-50",
  ghost: "text-secondary hover:bg-elevated hover:text-text disabled:opacity-50",
  danger: "bg-coral/15 text-coral hover:bg-coral/25 disabled:opacity-50",
} as const;

type Common = {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

type ButtonProps = Common &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkProps = Common & {
  href: string;
};

export function Button({
  children,
  variant = "primary",
  className = "",
  href,
  ...props
}: ButtonProps | LinkProps) {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-[9px] px-4 text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
