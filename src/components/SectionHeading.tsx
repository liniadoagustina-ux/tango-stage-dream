import type { ReactNode } from "react";

export function SectionHeading({
  children,
  className,
  align = "left",
}: {
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`mb-8 md:mb-10 ${align === "center" ? "text-center" : ""} ${className ?? ""}`}>
      <div className={`flex items-center gap-4 mb-4 ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-px w-16 bg-primary" />
      </div>
      <h2 className="font-serif uppercase text-gold text-4xl md:text-[3.5rem] text-balance leading-none">
        {children}
      </h2>
    </div>
  );
}
