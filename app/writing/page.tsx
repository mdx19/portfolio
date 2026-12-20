import type { Metadata } from "next";
import Link from "next/link";
import { ContactSection } from "@/components/ContactSection";
import { PageHead } from "@/components/PageHead";
import { shareMeta } from "@/content/site";
import { readingMinutes, posts } from "@/content/writing";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on the systems I build: what the code does, what it does not, and what I would change next.",
  ...shareMeta(
    "Writing — Madhav Chotaliya",
    "Notes on the systems I build: what the code does, what it does not, and what I would change next.",
  ),
};

export default function WritingPage() {
  return (
    <main id="main">
      <PageHead
        title="Writing"
        lede="Notes on the systems I build: what the code does, what it does not, and what I would change next."
      />

      <section className="section" aria-label="Posts">
        <div className="cards">
          {posts.map((post) => (
            <article className="card" key={post.slug}>
              <p className="post-date">
                {post.dateLabel} <span aria-hidden="true">&middot;</span>{" "}
                {readingMinutes(post)} min read
              </p>
              <h2 className="card-title card-title--post">
                <Link href={`/writing/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="card-problem">{post.summary}</p>
              <div className="post-cta">
                <Link className="btn" href={`/writing/${post.slug}`}>
                  Read post
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
