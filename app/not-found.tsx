import { PageHeader } from "@/components/page-header";

export default function NotFound() {
  return (
    <div className="stack">
      <PageHeader kicker="Not found" title="Requested admin entity was not found" description="The record may have been deleted, the scope may be invalid, or the current admin role may not be authorized to see it." />
    </div>
  );
}
