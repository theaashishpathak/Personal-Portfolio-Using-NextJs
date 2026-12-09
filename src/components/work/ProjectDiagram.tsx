import type { ProjectDiagramKind } from "@/types/project";

type ProjectDiagramProps = {
  kind: ProjectDiagramKind;
  title: string;
};

/**
 * Authored HTML/SVG technical diagrams used as project thumbnails when
 * anonymized or architecture-led case studies are better explained structurally.
 */
export function ProjectDiagram({ kind, title }: ProjectDiagramProps) {
  if (kind === "migration-map") {
    return (
      <div
        role="img"
        aria-label={title}
        className="flex h-full w-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface-soft p-5"
      >
        <div className="flex items-center justify-between font-mono text-[11px] text-text-muted">
          <span>WORDPRESS SOURCE</span>
          <span className="text-accent-secondary">DEPENDENCY ORDER</span>
          <span>LARAVEL TARGET</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {["01 Users", "02 Categories", "03 Media", "04 Posts"].map((step) => (
            <div
              key={step}
              className="rounded-xl border border-border bg-surface px-3 py-2.5 font-mono text-xs font-medium text-text-primary"
            >
              {step}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-[11px] text-text-secondary">
          <span>ID mapping &amp; FK integrity</span>
          <span className="text-accent">Slugs · Media · SEO</span>
        </div>
      </div>
    );
  }

  if (kind === "booking-workflow") {
    return (
      <div
        role="img"
        aria-label={title}
        className="flex h-full w-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface-soft p-5"
      >
        <div className="flex items-center justify-between font-mono text-[11px] text-text-muted">
          <span>VISITOR FLOW</span>
          <span className="text-accent-secondary">ADMIN CRUD</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {["Service", "Doctor", "Availability", "Enquiry"].map((node, idx) => (
            <div key={node} className="flex items-center gap-2">
              <span className="rounded-lg border border-border bg-surface px-2.5 py-1.5 font-mono text-xs text-text-primary">
                {node}
              </span>
              {idx < 3 ? (
                <span className="font-mono text-xs text-accent" aria-hidden="true">
                  →
                </span>
              ) : null}
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-3 font-mono text-[11px] text-text-secondary">
          WP Admin: Categories · Doctors · Availability · Status review
        </div>
      </div>
    );
  }

  if (kind === "gallery-layout") {
    return (
      <div
        role="img"
        aria-label={title}
        className="flex h-full w-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface-soft p-5"
      >
        <div className="flex items-center justify-between font-mono text-[11px] text-text-muted">
          <span>EDITOR CONFIG</span>
          <span className="text-accent-secondary">RESPONSIVE GRID</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2 h-12 rounded-lg border border-border bg-surface" />
          <div className="h-12 rounded-lg border border-border bg-surface" />
          <div className="h-10 rounded-lg border border-border bg-surface" />
          <div className="col-span-2 h-10 rounded-lg border border-border bg-surface" />
        </div>
        <div className="border-t border-border pt-3 font-mono text-[11px] text-text-secondary">
          Scoped CSS Grid · Mixed aspect ratios · Theme compatible
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={title}
      className="flex h-full w-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface-soft p-5"
    >
      <div className="flex items-center justify-between font-mono text-[11px] text-text-muted">
        <span>CLIENT DELIVERY</span>
        <span className="text-accent-secondary">WORDPRESS / PHP</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {["Templates & Builders", "WooCommerce", "WPML / Multilingual", "Responsive QA"].map(
          (item) => (
            <div
              key={item}
              className="rounded-lg border border-border bg-surface px-2.5 py-2 font-mono text-[11px] text-text-primary"
            >
              {item}
            </div>
          )
        )}
      </div>
      <div className="border-t border-border pt-3 font-mono text-[11px] text-text-secondary">
        Production implementation &amp; launch verification
      </div>
    </div>
  );
}
