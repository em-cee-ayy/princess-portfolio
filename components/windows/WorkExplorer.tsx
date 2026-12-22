"use client";

import { useEffect, useRef } from "react";
import { StudyHeader, StudySection } from "./StudyLayout";
import GrowthStudy from "./GrowthStudy";
import { caseStudies } from "@/lib/caseStudies";
import StudyArt from "./StudyArt";
import SystemLoopStrip, { LAYERS } from "@/components/SystemLoopStrip";

export default function WorkExplorer({
  focusId = "growth",
  onSelect,
  onOpenApp,
}: {
  focusId?: string;
  onSelect: (id: string) => void;
  onOpenApp?: (id: string) => void;
}) {
  const active = caseStudies.find((c) => c.id === focusId);

  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const panel = container.current?.closest(".xp-content");
    if (panel) panel.scrollTop = 0;
    const selected = container.current?.querySelector<HTMLElement>(".xp-tab.active");
    if (selected?.parentElement) {
      const tabs = selected.parentElement;
      const offset = selected.getBoundingClientRect().left - tabs.getBoundingClientRect().left;
      if (offset < 0 || offset + selected.offsetWidth > tabs.clientWidth) {
        tabs.scrollLeft += offset - (tabs.clientWidth - selected.offsetWidth) / 2;
      }
    }
  }, [focusId]);

  return (
    <div ref={container} className="-m-3">
      <div className="xp-addressbar">
        <span style={{ color: "#666" }}>Address</span>
        <input value={`C:\\Users\\Mariah\\Portfolio\\${focusId}`} readOnly />
      </div>
      <div className="xp-tabs overflow-x-auto overflow-y-hidden whitespace-nowrap">
        <button
          className={`xp-tab ${!active ? "active" : ""}`}
          aria-pressed={!active}
          onClick={() => onSelect("growth")}
        >
          <span aria-hidden="true">🔎</span> Product Growth
        </button>
        {caseStudies.map((c) => (
          <button
            key={c.id}
            className={`xp-tab ${c.id === focusId ? "active" : ""}`}
            aria-pressed={c.id === focusId}
            onClick={() => onSelect(c.id)}
          >
            <span>{c.emoji}</span>
            <span>{c.role}</span>
          </button>
        ))}
      </div>

      <article className="bg-white border border-[#999] p-4 text-[13px] leading-relaxed min-h-[380px]">
        {!active ? (
          <GrowthStudy />
        ) : (
          <div className="independent-study" style={{ "--project": LAYERS[active.id].accent } as React.CSSProperties}>
            <div className="study-intro">
              <StudyArt id={active.id} />
              <StudyHeader eyebrow={active.role + " / " + active.status} title={active.title}>
                {active.pitch}
              </StudyHeader>
            </div>
            {active.mockupUrl && onOpenApp && (
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button className="xp-btn" onClick={() => onOpenApp("happytrails")}>
                  🥾 Try the interactive mockups
                </button>
                <a href={active.mockupUrl} target="_blank" rel="noreferrer" className="xp-link">
                  Open full screen ↗
                </a>
              </div>
            )}
            {active.liveUrl && (
              <p className="mt-3">
                <a href={active.liveUrl} target="_blank" rel="noreferrer" className="xp-link">
                  Explore the project site ↗
                </a>
              </p>
            )}
            {active.id === "phantomprd" && onOpenApp && (
              <button className="xp-btn mt-3" onClick={() => onOpenApp("governance")}>
                Open the AI Governance Framework
              </button>
            )}
            <StudySection label="The problem"><p>{active.problem}</p></StudySection>
            <StudySection label="The insight"><p>{active.insight}</p></StudySection>
            <SectionList label="Key build decisions" items={active.buildDecisions} />
            <SectionList label="Feature set" items={active.features} />
            <StudySection label="Tech stack">
              <div className="flex flex-wrap gap-1.5">
                {active.stack.map((s) => (
                  <span key={s} className="px-2 py-0.5 border study-tag text-[11px] rounded-sm">
                    {s}
                  </span>
                ))}
              </div>
            </StudySection>
            <SectionList label="Outcomes + lineage" items={active.outcomes} />
            <div className="mt-4">
              <SystemLoopStrip activeId={active.id} onSelect={onSelect} />
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

function SectionList({ label, items }: { label: string; items: string[] }) {
  return (
    <StudySection label={label}>
      <ul className="list-disc pl-5 space-y-1">
        {items.map((it) => <li key={it}>{it}</li>)}
      </ul>
    </StudySection>
  );
}
