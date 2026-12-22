"use client";

import resume from "@/lib/resume.json";

export default function Resume() {
  return (
    <div className="-m-3">
      <div className="xp-addressbar">
        <span style={{ color: "#666" }}>Address</span>
        <input value="C:\Users\Mariah\resume.doc" readOnly />
      </div>

      {/* Download bar */}
      <div
        className="flex items-center justify-between gap-3 px-4 py-2"
        style={{
          background: "linear-gradient(180deg, #fffbe6 0%, #f5e9b5 100%)",
          borderBottom: "1px solid #aca899",
        }}
      >
        <div className="text-[12px]">
          <strong>💾 take a copy</strong>{" "}
          <span className="text-[#555]">
            download my one-page résumé.
          </span>
        </div>
        <a
          href="/Mariah-Anderson-resume.pdf"
          download="Mariah-Anderson-resume.pdf"
          className="xp-btn"
          style={{ textDecoration: "none", display: "inline-block" }}
        >
          ⬇ Download Resume.pdf
        </a>
      </div>

      <div
        className="bg-white border border-[#999] p-5 serif"
        style={{
          minHeight: 400,
          fontSize: 13,
          lineHeight: 1.55,
          color: "#111",
        }}
      >
        <div className="text-center">
          <div style={{ fontSize: 26, fontWeight: "bold" }}>
            Mariah Anderson
          </div>
          <div className="italic text-[12px] tracking-wide">
            {resume.headline}
          </div>
          <div className="text-[11px] mt-1.5 leading-snug">
            <a className="xp-link" href="mailto:mariah.c.anderson@gmail.com">
              mariah.c.anderson@gmail.com
            </a>{" "}
            ·{" "}
            <a
              className="xp-link"
              href="https://www.linkedin.com/in/mariahanderson"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/mariahanderson
            </a>
            <br />
            <a
              className="xp-link"
              href="https://github.com/em-cee-ayy"
              target="_blank"
              rel="noreferrer"
            >
              github.com/em-cee-ayy
            </a>{" "}
            ·{" "}
            <a
              className="xp-link"
              href={resume.portfolio}
              target="_blank"
              rel="noreferrer"
            >
              {new URL(resume.portfolio).hostname}
            </a>
          </div>
        </div>

        <Section label="SUMMARY">{resume.summary}</Section>
        <Section label="EXPERIENCE">
          {resume.experience.map((job) => (
            <div key={job.company} className="mb-3">
              <Job company={job.company} title={job.title} time={job.dates}>
                {job.bullets.map((line) => <li key={line}>{line}</li>)}
              </Job>
            </div>
          ))}
        </Section>
        <Section label="SELECTED PROJECT">
          <strong>{resume.project.title}</strong> {resume.project.body}
        </Section>
        <Section label="SKILLS">
          {resume.skills.map(([label, body]) => <SkillRow key={label} label={label} body={body} />)}
        </Section>
        <Section label="EDUCATION">
          {resume.education.map((line) => <p key={line}>{line}</p>)}
        </Section>
      </div>
    </div>
  );
}

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4">
      <div
        style={{
          borderBottom: "1px solid #444",
          fontWeight: "bold",
          letterSpacing: 2,
          fontSize: 11,
          paddingBottom: 2,
        }}
      >
        {label}
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Job({
  company,
  title,
  time,
  children,
}: {
  company: string;
  title: string;
  time: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex justify-between text-[12px] flex-wrap gap-2">
        <strong>
          {company} - {title}
        </strong>
        <span className="italic">{time}</span>
      </div>
      <ul className="list-disc pl-5 mt-1 text-[12px] space-y-1">{children}</ul>
    </div>
  );
}

function SkillRow({ label, body }: { label: string; body: string }) {
  return (
    <div className="text-[12px] mb-1.5">
      <strong>{label}:</strong> {body}
    </div>
  );
}
