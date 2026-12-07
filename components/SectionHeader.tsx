export default function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  align?: "left" | "center";
  dark?: boolean;
}) {
  const centered = align === "center";
  return (
    <div className={`mb-12 sm:mb-14 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.16em] mb-4 ${
          dark ? "text-blue-300" : "text-accent"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl sm:text-4xl font-semibold tracking-tight leading-tight mb-4 ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`text-lg leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
