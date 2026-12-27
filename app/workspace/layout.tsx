import { WorkspaceProvider } from "@/lib/workspace/store";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Workspace",
  description: "Liquivanta session workspace for cash flow forecasting, scenarios and financial insights.",
  path: "/workspace",
});

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return <WorkspaceProvider>{children}</WorkspaceProvider>;
}
