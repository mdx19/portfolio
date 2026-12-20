import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/ContactSection";
import { shareMeta } from "@/content/site";
import { getPost, posts, readingMinutes } from "@/content/writing";
import { SectionLabel } from "@/components/SectionLabel";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    ...shareMeta(`${post.title} — Madhav Chotaliya`, post.summary),
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const index = posts.findIndex((item) => item.slug === post.slug);
  const next = posts[(index + 1) % posts.length];

  return (
    <main id="main">
      <Link className="backlink" href="/writing">
        &#8592; All writing
      </Link>

      <header className="page-head">
        <h1 className="page-title">{post.title}</h1>
        <p className="post-meta">
          {post.dateLabel} <span aria-hidden="true">&middot;</span>{" "}
          {readingMinutes(post)} min read
        </p>
      </header>

      <article className="section post-body">
        {post.blocks.map((block) =>
          block.kind === "h" ? (
            <SectionLabel className="post-sub" key={block.text}>
              {block.text}
            </SectionLabel>
          ) : (
            <p className="detail-body" key={block.text}>
              {block.text}
            </p>
          ),
        )}
      </article>

      <div className="detail-foot">
        <Link href="/writing">&#8592; All writing</Link>
        {next.slug !== post.slug ? (
          <Link href={`/writing/${next.slug}`}>Next post &#8594;</Link>
        ) : null}
      </div>

      <ContactSection />
    </main>
  );
}
