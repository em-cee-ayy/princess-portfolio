"use client";

type Props = { onOpenWork: () => void };

export default function Welcome({ onOpenWork }: Props) {
  return (
    <div style={{ fontSize: 12, lineHeight: 1.5, maxWidth: 480 }}>
      <p>
        oh, hey! i'm{" "}
        <a
          href="https://www.linkedin.com/in/mariahanderson"
          target="_blank"
          rel="noreferrer"
          className="xp-link"
        >
          Mariah
        </a>. welcome to my little corner of the internet!
      </p>
      <p className="mt-3">
        <strong>i love figuring out why someone got stuck.</strong>{" "}
        sometimes the fix is a line of code. sometimes it’s one sentence next to a button.
      </p>
      <p className="mt-3">
        i’m a senior technical account manager at OpenLoop Health. i get to see both
        sides of a launch. can a new client set things up on their own? can their
        customers actually get through intake and checkout?
      </p>
      <p className="mt-3">
        before that, i built AI tools at SOCi and helped 20 teammates get comfortable
        using AI responsibly. my psychology degree and UX training still shape
        the first question i ask when i build something. what’s the person on the
        other side of the screen thinking right now?
      </p>
      <p className="mt-3">
        <button className="xp-btn" onClick={onOpenWork}>🔎 try both sides of my store demo</button>
      </p>
      <p className="mt-3">
        this desktop is a love letter to the internet i grew up with.
        poke around <strong>work.explorer</strong>, play <em>Spill the Beans</em>,
        or try the <em>Brain Lab</em>. have fun &lt;3333
      </p>
    </div>
  );
}
