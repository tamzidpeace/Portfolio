import Reveal from "./Reveal.tsx";

interface SectionHeaderProps {
  kicker: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

function SectionHeader({
  kicker,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps): React.ReactElement {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <Reveal className={`flex flex-col gap-4 mb-12 sm:mb-16 ${alignCls} ${className}`}>
      <span className="kicker">{kicker}</span>
      <h2 className="h-display text-3xl sm:text-5xl text-ink">{title}</h2>
      {description && (
        <p className="text-mute text-base sm:text-lg max-w-2xl leading-relaxed">{description}</p>
      )}
    </Reveal>
  );
}

export default SectionHeader;
