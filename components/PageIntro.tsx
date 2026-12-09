type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  children?: React.ReactNode;
};

// Opening block for inner pages; sits under the fixed navbar
export default function PageIntro({ eyebrow, title, intro, children }: Props) {
  return (
    <section className="pt-32 sm:pt-36 pb-14 sm:pb-16 px-4 sm:px-6 lg:px-8 bg-paper">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-5">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl sm:text-5xl font-semibold text-ink leading-[1.1] tracking-tight mb-6">{title}</h1>
        <p className="max-w-2xl text-lg text-slate-600 leading-relaxed">{intro}</p>
        {children}
      </div>
    </section>
  );
}
