import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="marketing-shell flex min-h-[70vh] flex-col justify-center py-24">
      <p className="text-sm text-mint">Page not found</p>
      <h1 className="mt-3 font-heading text-4xl">This page is not part of Liquivanta.</h1>
      <p className="mt-4 max-w-xl text-secondary">
        The address may be outdated, or the page may have moved. Return to the homepage or open the workspace.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/workspace" variant="secondary">
          Open workspace
        </Button>
      </div>
    </main>
  );
}
