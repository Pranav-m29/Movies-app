interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="font-mono text-xs uppercase tracking-[0.4em] text-neonRed">{eyebrow}</p>
      <h2 className="font-display text-3xl uppercase tracking-[0.08em] text-white md:text-4xl">
        {title}
      </h2>
      <p className="text-sm leading-7 text-soft md:text-base">{description}</p>
    </div>
  );
}
