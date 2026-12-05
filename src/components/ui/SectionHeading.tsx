import Reveal from "../Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-[46rem] ${className}`}>
      <p className={`t-eyebrow ${center ? "" : "eyebrow-rule"}`}>{eyebrow}</p>
      <h2 className="t-h2 mt-5">{title}</h2>
      {lead && <p className={`t-lead mt-6 ${center ? "mx-auto" : ""} max-w-[40rem]`}>{lead}</p>}
    </Reveal>
  );
}
