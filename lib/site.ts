export const siteConfig = {
  name: "Liquivanta",
  tagline: "See what's ahead. Stay financially prepared.",
  description:
    "AI-powered cash flow forecasting and financial intelligence for businesses. Turn financial records into forward-looking forecasts, liquidity risk signals and scenario comparisons.",
  locale: "en",
} as const;

export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/$/, "");
  }
  if (process.env.VERCEL_ENV === "production") {
    return "https://www.liquivanta.com";
  }
  return "http://localhost:3000";
}

export const marketingNav = [
  { href: "/features", label: "Features" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = {
  product: [
    { href: "/features", label: "Features" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/pricing", label: "Pricing" },
    { href: "/get-started", label: "Get started" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/request-access", label: "Request access" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;
