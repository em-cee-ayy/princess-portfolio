// Small pixel illustrations for the independent projects, drawn on a 48 × 28 grid.
const art: Record<string, React.ReactNode> = {
  brainmode: (
    <>
      <path fill="#4265bb" d="M17 3h11v2h-6v3h-3v8h3v3h9v-2h3v4h-3v2H17v-2h-4v-3h-2V8h2V5h4z"/>
      <path fill="#829ff6" d="M17 4h5v2h-4v3h-3v7h-2V9h2V6h2z"/>
      <path fill="#e89a26" d="M30 3h2v4h4v2h-4v4h-2V9h-4V7h4zM6 13h2v2H6zM39 17h2v2h-2z"/>
      <path fill="#5d70dc" d="M6 3h2v2h2v2H8v2H6V7H4V5h2zM40 6h2v2h-2z"/>
    </>
  ),
  happytrails: (
    <>
      <path fill="#ee9350" d="M30 2h7v2h2v7h-2v2h-7v-2h-2V4h2z"/>
      <path fill="#749992" d="M2 23v-3h4v-4h4v-4h4V8h4V4h4v4h4v4h4v4h4v4h4v3z"/>
      <path fill="#fff" d="M14 12V8h4V4h4v4h4v4h-4v-2h-4v2z"/>
      <path fill="#375f59" d="M9 24v-3h8v-3h5v-3h6v-2h5v3h4v4h7v4z"/>
      <path fill="#244e41" d="M6 13h2v3h2v3h2v3H8v3H6v-3H2v-3h2v-3h2zM39 11h2v4h2v3h2v4h-4v3h-2v-3h-4v-4h2v-3h2z"/>
      <path fill="#ffdc9a" d="M25 18h5v2h-4v2h4v2h-9v-3h2v-2h2z"/>
    </>
  ),
  abrc: (
    <>
      <path fill="#5d8538" d="M23 13h2v8h3v-3h7v3h-3v2h-7v3h-2v-4h-7v-2h-3v-3h7v3h3z"/>
      <path fill="#d94f3d" d="M20 2h8v5h5v7h-5v4h-8v-4h-5V7h5z"/>
      <path fill="#ffdc54" d="M21 6h6v2h2v5h-2v2h-6v-2h-2V8h2z"/>
      <path fill="#412638" d="M21 9h2v2h-2zM25 9h2v2h-2zM23 12h2v1h-2z"/>
      <path fill="#d5951c" d="M7 5h2v3h3v2H9v3H7v-3H4V8h3zM38 10h2v2h2v2h-2v2h-2v-2h-2v-2h2z"/>
    </>
  ),
  phantomprd: (
    <>
      <path fill="#125c64" d="M21 2h6v2h6v2h4v9h-2v4h-3v3h-4v2h-3v2h-2v-2h-3v-2h-4v-3h-3v-4h-2V6h4V4h6z"/>
      <path fill="#1b998b" d="M22 4h4v2h6v2h3v6h-2v4h-3v2h-4v2h-4v-2h-4v-2h-3v-4h-2V8h3V6h6z"/>
      <path fill="#70dcca" d="M22 4h2v18h-2v-2h-4v-2h-3v-4h-2V8h3V6h6z"/>
      <path fill="white" d="M17 12h3v2h3v-2h2v-2h2V8h3v4h-2v2h-2v2h-2v2h-4v-2h-3z"/>
      <path fill="#259b88" d="M4 11h2v2h2v2H6v2H4v-2H2v-2h2zM41 5h2v2h2v2h-2v2h-2V9h-2V7h2z"/>
    </>
  ),
};

export default function StudyArt({ id }: { id: string }) {
  return <svg aria-hidden="true" className="study-art" viewBox="0 0 48 28" shapeRendering="crispEdges">{art[id]}</svg>;
}
