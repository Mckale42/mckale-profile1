"use client";

type SectionEyebrowProps = {
  label: string;
  accentClassName?: string;
  lineClassName?: string;
  className?: string;
};

export default function SectionEyebrow({
  label,
  accentClassName = "text-[#3B82F6]",
  lineClassName = "bg-[#3B82F6]/50",
  className = "mb-16",
}: SectionEyebrowProps) {
  return (
    <h3 className={`text-sm font-medium tracking-widest uppercase flex items-center gap-4 ${accentClassName} ${className}`}>
      <span className={`w-12 h-[1px] ${lineClassName}`}></span>
      {label}
    </h3>
  );
}
