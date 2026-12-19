import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main">
      <header className="page-head">
        <h1 className="page-title">Not found</h1>
        <p className="page-lede">That page doesn&rsquo;t exist.</p>
      </header>
      <p className="page-actions">
        <Link className="btn" href="/">
          Back home
        </Link>
      </p>
    </main>
  );
}
