const foundationalLevels = [
  { title: "Awareness", note: "Baseline understanding and shared vocabulary across teams." },
  { title: "Proficiency", note: "Hands-on capability with guided playbooks and patterns." },
  { title: "Autonomy", note: "Independent decision-making with repeatable results." },
  { title: "Mastery", note: "Mentors others and sets standards for the organization." },
];

const channels = [
  { name: "Organic", summary: "SEO, content, and community-led motions with consistent signal." },
  { name: "Paid", summary: "Performance marketing with disciplined testing cadences." },
  { name: "Lifecycle", summary: "Retention, activation, and cross-sell journeys at every stage." },
  { name: "Outbound", summary: "Targeted outreach with clear handoffs from prospecting to close." },
];

const disciplines = [
  "Product & UX",
  "Engineering",
  "Data & Analytics",
  "Revenue Operations",
  "Customer Success",
  "Enablement",
];

function Pill({ label }: { label: string }) {
  return (
    <span className="rounded-full bg-panel px-3.5 py-2 text-sm font-medium text-foreground/90 ring-1 ring-inset ring-border/70">
      {label}
    </span>
  );
}

function SectionHeading({
  title,
  eyebrow,
  description,
}: {
  title: string;
  eyebrow: string;
  description: string;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent/90">{eyebrow}</p>
      <div className="space-y-1">
        <h2 className="text-xl font-semibold leading-tight text-foreground">{title}</h2>
        <p className="text-sm text-muted">{description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 lg:gap-8 lg:px-8">
      <header className="rounded-2xl border border-border/70 bg-surface/90 p-6 shadow-strong ring-1 ring-border/60 backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Skill Pool</p>
            <div className="space-y-1">
              <h1 className="text-3xl font-semibold leading-tight text-foreground lg:text-4xl">
                T-shaped expertise at a glance
              </h1>
              <p className="text-base text-muted">
                Highlight foundational readiness, channel depth, and cross-functional disciplines in one responsive layout.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 lg:items-center lg:justify-end">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-panel px-4 py-2 text-sm font-semibold text-foreground/90 shadow-sm transition hover:-translate-y-[1px] hover:border-accent/70 hover:text-foreground focus-visible:focus-ring"
            >
              Clear All
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent">Soon</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-background shadow-sm transition hover:-translate-y-[1px] hover:bg-accent/90 focus-visible:focus-ring"
            >
              Export
              <span className="rounded-full bg-background/20 px-2 py-0.5 text-[11px] font-semibold text-background">Beta</span>
            </button>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          {["Product marketing", "Platform", "Enterprise", "Self-serve"].map((item) => (
            <Pill key={item} label={item} />
          ))}
        </div>
      </header>

      <div className="grid auto-rows-max gap-6 lg:grid-cols-3">
        <section className="col-span-full rounded-2xl border border-border/70 bg-surface p-6 shadow-soft ring-1 ring-border/60">
          <SectionHeading
            title="Foundational Level"
            eyebrow="Top of the map"
            description="Use shared criteria to calibrate the team before exploring specialties."
          />
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {foundationalLevels.map((item) => (
              <div
                key={item.title}
                className="h-full rounded-xl border border-border/60 bg-panel px-4 py-3 shadow-inner ring-1 ring-inset ring-border/50"
              >
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                <p className="mt-1 text-sm text-muted">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="col-span-full rounded-2xl border border-border/70 bg-surface p-6 shadow-soft ring-1 ring-border/60">
          <SectionHeading
            title="Channel Expertise"
            eyebrow="Second row"
            description="Layer in go-to-market channels with depth statements to track coverage."
          />
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel) => (
              <div
                key={channel.name}
                className="flex h-full flex-col justify-between gap-2 rounded-xl border border-border/60 bg-panel px-4 py-3 shadow-inner ring-1 ring-inset ring-border/50"
              >
                <p className="text-sm font-semibold text-foreground">{channel.name}</p>
                <p className="text-sm text-muted">{channel.summary}</p>
                <div className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-accent">
                  <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                  Placeholder depth
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border/70 bg-surface p-6 shadow-soft ring-1 ring-border/60 lg:col-start-2">
          <SectionHeading
            title="Disciplines"
            eyebrow="Center column"
            description="Blend core disciplines to show how broad skills intersect with each channel."
          />
          <div className="mt-4 space-y-3">
            {disciplines.map((discipline) => (
              <div
                key={discipline}
                className="flex items-center justify-between rounded-xl border border-border/60 bg-panel px-4 py-3 ring-1 ring-inset ring-border/50"
              >
                <p className="text-sm font-semibold text-foreground">{discipline}</p>
                <span className="text-xs font-semibold text-muted">Placeholder</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
