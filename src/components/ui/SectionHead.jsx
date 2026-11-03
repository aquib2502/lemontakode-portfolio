import { Reveal } from "./Reveal";

export default function SectionHead({ eyebrow, title, children, className = "", align = "left", onDark = false }) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <p className={`eyebrow mb-5 ${onDark ? "!text-[#a9a69b]" : ""}`}>{eyebrow}</p>}
      <h2 className="display-l">{title}</h2>
      {children && <div className={`lead mt-6 ${onDark ? "!text-[#b9b6aa]" : ""} ${align === "center" ? "mx-auto" : ""}`}>{children}</div>}
    </Reveal>
  );
}
