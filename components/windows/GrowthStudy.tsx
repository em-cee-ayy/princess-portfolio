"use client";

import { useState } from "react";
import { StudyHeader, StudySection } from "./StudyLayout";

const questions = [
  ["Will this go live right away?", "No. Your draft stays private until you choose Publish."],
  ["Can I change the name later?", "Yes. You can edit the name in Store settings, even after review."],
  ["What happens next?", "A reviewer checks the draft. You’ll get an email if anything needs a second look."],
];

function Switch({ label, choices, second, onChange }: {
  label: string;
  choices: [string, string];
  second: boolean;
  onChange: (second: boolean) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-1 flex-wrap">
      {choices.map((choice, i) => (
        <button key={choice} className="xp-btn" aria-pressed={second === (i === 1)}
          style={second === (i === 1) ? { background: "#174989", color: "white" } : undefined}
          onClick={() => onChange(i === 1)}>
          {choice}
        </button>
      ))}
    </div>
  );
}

function Store({ checkout, guided }: { checkout: boolean; guided: boolean }) {
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="mt-2 border border-[#b0bfca] bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="text-[26px]">🌲</span>
        <div><strong>Pine &amp; Paper</strong><p>{checkout ? "Trail map · $8.00" : "Store preview · Draft logo"}</p></div>
      </div>
      {!submitted && checkout && (
        <div className="mt-2 border-t border-[#d5dfeb] pt-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} />
            Use saved card •••• 1234
          </label>
          {guided && <p className="mt-1 text-[#124a85]">Check the box to confirm your saved card and enable Place order.</p>}
        </div>
      )}
      {guided && !checkout && !submitted && (
        <div className="mt-2 border-t border-[#d5dfeb] pt-1">
          {questions.map(([q, a]) => (
            <details key={q} className="py-1">
              <summary className="cursor-pointer text-[#124a85] underline">{q}</summary>
              <p className="pl-4">{a}</p>
            </details>
          ))}
        </div>
      )}
      <p role="status" className="mt-2">
        {submitted && (checkout ? "Demo order complete. No payment taken." : "In review. Your draft is still private.")}
      </p>
      <button className="xp-btn mt-1 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={checkout && !confirmed && !submitted}
        onClick={() => { setSubmitted(!submitted); setConfirmed(false); }}>
        {submitted ? "Try again" : checkout ? "Place order" : "Submit for review"}
      </button>
    </div>
  );
}

function Experiment({ checkout }: { checkout: boolean }) {
  const [guided, setGuided] = useState(false);
  return (
    <>
      <p className="mt-2">
        {checkout
          ? "You’re buying a trail map. Your card is already on file. Why can’t you place the order?"
          : "You’re setting up a store. Your logo is still a draft. Will customers see it if you submit for review?"}
      </p>
      <div className="mt-3 border border-[#8099b2] bg-[#f0f4fa] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong>{checkout ? "Customer checkout" : "Client setup"}</strong>
          <Switch label="Compare versions" choices={["A. Original", "B. With help"]} second={guided} onChange={setGuided} />
        </div>
        <Store key={String(guided)} checkout={checkout} guided={guided} />
        <p className="mt-2 text-[11px] text-[#40556a]">Fictional demo. Nothing is saved or sent.</p>
      </div>
      <StudySection label="What I found at OpenLoop">
        <p>{checkout
          ? "I reproduced a checkout issue on two paths. The discount code worked. The missing step was confirming a saved card. I wrote instructions and the sales team confirmed a purchase went through."
          : "Setup questions kept coming up, so I built a searchable knowledge-base prototype with separate views for clients and teammates. I wanted to see what would happen if the answer appeared right where someone hesitated."}</p>
      </StudySection>
      <StudySection label="How I’d run the A/B test">
        {checkout ? (
          <p>I’d randomly assign shoppers starting checkout with a saved card to A or B and keep their version consistent on return visits. I’d compare the share who pay within 24 hours. I’d track card confirmations to see why, and watch for payment errors and duplicate orders.</p>
        ) : (
          <>
            <p>I’d randomly assign new accounts at setup start to the current flow or inline answers. I’d compare the share submitting a valid first draft within seven days, adjusting that window to the usual setup time before launch.</p>
            <p className="mt-2">I’d track help opens, submissions, errors and corrections by account, then check how many stores publish. With too little traffic, I’d watch a few clients try both versions in alternating order. Are they confused, or waiting for someone to approve the logo?</p>
          </>
        )}
      </StudySection>
      <details className="mt-3">
        <summary className="cursor-pointer text-[#124a85] underline">
          {checkout ? "What if the shopper leaves?" : "What happens after the first store goes live?"}
        </summary>
        <p className="mt-1">{checkout
          ? "In a separate test, I’d randomly hold back a reminder for some opted-in shoppers who left a cart for an hour. I’d recheck consent and purchase status before sending one email with a link back to the cart. I’d compare completed purchases after 24 hours and watch unsubscribes."
          : "If an active client repeatedly adds a second location but stops at setup, I’d first ask what blocked them. If they need guidance, I’d test a walkthrough against the current flow and compare second locations published per eligible client. I’d watch for extra support requests."}</p>
      </details>
    </>
  );
}

export default function GrowthStudy() {
  const [checkout, setCheckout] = useState(false);
  return (
    <>
      <StudyHeader eyebrow="OpenLoop Health / Product growth · Proposed tests" title="One store, two people trying to get unstuck">
        I want a prospect to be able to picture running their own store. That means making setup clear for the new client and checkout easy for their customers. Here’s how I’d test both ideas in a fictional store.
      </StudyHeader>
      <StudySection label="Pick a perspective, then compare A and B">
        <Switch label="Choose a perspective" choices={["Client setup", "Customer checkout"]} second={checkout} onChange={setCheckout} />
      </StudySection>
      <Experiment key={String(checkout)} checkout={checkout} />
      <StudySection label="A comparison I ran at SOCi">
        <p>I built a tool to generate API calls for support tasks. I asked the team to try a dropdown first, then clickable tiles. The tiles got better feedback, so we kept them. About 13 teammates used that version.</p>
      </StudySection>
    </>
  );
}
