import Link from 'next/link';

export default function HomePage() {
  return (
  
      </p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6 max-w-2xl">
       This resource provides information addressing common questions and misconceptions regarding ADHD medications, clinical research, and adverse event reporting. The material is intended to inform interested parties and facilitate understanding of publicly available regulatory, clinical, and pharmacovigilance information, as well as describe the methodology and interpretation applied throughout this review.
{' '}
        <span className="text-fd-primary">Topics found in this resource include adverse event reporting, causality assessment, ADHD advisory committees, international clinical trials and good clinical practice, regulatory guidance, administrative and procedural processes, and topics that apply across multiple regulated products and healthcare settings.
Some web links (URLs) embedded within referenced documents may have changed since the original documents were published. If you encounter a link that does not work, please search for the document using its title or citation information. For additional assistance, refer to the source documentation or contact the originating organization.</span>{' '}
      </h1>
      
      </p>
      <div className="flex gap-3 flex-wrap justify-center mb-16">
        <Link
          href="/docs"
          className="inline-flex items-center justify-center rounded-md bg-fd-primary px-6 py-3 text-sm font-medium text-fd-primary-foreground shadow hover:opacity-90 transition-opacity"
        >
          Read the clinical review
        </Link>
        <Link
          href="/docs/safety-data"
          className="inline-flex items-center justify-center rounded-md border border-fd-border px-6 py-3 text-sm font-medium text-fd-foreground shadow-sm hover:bg-fd-accent transition-colors"
        >
          View safety data
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl w-full text-left">
        {[
          { value: '4x', label: 'Safety advantage', sub: 'vs. average drug' },
          { value: '75.2%', label: 'Concomitant rate', sub: 'not suspected as cause' },
          { value: '0.79%', label: 'FAERS share', sub: 'of 169,640 total reports' },
          { value: '105', label: 'Studies reviewed', sub: 'across 25 countries' },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-fd-border bg-fd-card p-6"
          >
            <p className="text-3xl font-extrabold text-fd-primary">{s.value}</p>
            <p className="text-sm font-semibold mt-2">{s.label}</p>
            <p className="text-xs text-fd-muted-foreground mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 max-w-3xl w-full text-left mt-12">
        {[
          {
            title: 'Presence Does Not Equal Causation',
            body: '3 of 4 adverse event reports list ADHD medications as concomitant — present but not believed to have caused the event.',
          },
          {
            title: 'Minimal Footprint',
            body: 'Under 1% of all FAERS reports involve ADHD stimulants, despite being among the most prescribed drug classes in the U.S.',
          },
          {
            title: 'Global Consistency',
            body: 'Safety and efficacy findings hold across 25 countries from 2004–2025 — not an artifact of any single healthcare system.',
          },
          {
            title: 'Transparent Methodology',
            body: 'FAERS explicitly distinguishes suspected causation from concomitant presence — the gold standard for pharmacovigilance.',
          },
        ].map((p) => (
          <div
            key={p.title}
            className="rounded-lg border border-fd-border bg-fd-card p-6"
          >
            <h3 className="text-sm font-bold mb-2">{p.title}</h3>
            <p className="text-sm text-fd-muted-foreground">{p.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 border-t border-fd-border pt-8 max-w-2xl w-full text-center">
        <p className="text-xs text-fd-muted-foreground mb-3">Full documentation</p>
        <p className="text-lg font-bold mb-2">
          FDA data. 105 studies. 25 countries.
        </p>
        <p className="text-sm text-fd-muted-foreground mb-4">
          Clinical review, methodology, and full study library.
        </p>
        <Link
          href="/docs"
          className="inline-flex items-center justify-center rounded-md bg-fd-primary px-6 py-3 text-sm font-medium text-fd-primary-foreground shadow hover:opacity-90 transition-opacity"
        >
          Explore the docs
        </Link>
      </div>
    </main>
  );
}
