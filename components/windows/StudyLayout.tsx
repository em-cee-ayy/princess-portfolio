import type { ReactNode } from "react";

export function StudyHeader({ eyebrow, title, children }: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <header>
      <p className="text-[11px] uppercase tracking-wider text-[#39557d]">{eyebrow}</p>
      <h2 className="serif text-[23px] leading-tight mt-1">{title}</h2>
      <p className="mt-2">{children}</p>
    </header>
  );
}

export function StudySection({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="mt-4">
      <h3 className="font-bold mb-1">{label}</h3>
      {children}
    </section>
  );
}
