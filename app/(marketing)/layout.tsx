import { MarketingFooter } from "@/components/marketing/footer";
import { MarketingHeader } from "@/components/marketing/header";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col">
      <MarketingHeader />
      <div id="main" className="flex-1">
        {children}
      </div>
      <MarketingFooter />
    </div>
  );
}
