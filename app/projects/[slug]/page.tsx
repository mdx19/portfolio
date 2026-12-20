import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/ContactSection";
import { ArrowUpRight } from "@/components/Icons";
import { getProject, projects } from "@/content/projects";
import { shareMeta } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
    ...shareMeta(`${project.name} — Madhav Chotaliya`, project.tagline),
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main">
      <Link className="backlink" href="/projects">
        &#8592; All work
      </Link>

      <header className="page-head">
        <h1 className="page-title">{project.name}</h1>
        <p className="page-lede">{project.tagline}</p>
        <div className="page-actions">
          {project.liveUrl ? (
            <a className="btn" href={project.liveUrl} target="_blank" rel="noopener">
              Live demo <ArrowUpRight />
            </a>
          ) : null}
          <a className="btn" href={project.codeUrl} target="_blank" rel="noopener">
            Code on GitHub <ArrowUpRight />
          </a>
        </div>
      </header>

      <section className="section" aria-labelledby="problem-title">
        <h2 className="section-label" id="problem-title">
          The problem
        </h2>
        <p className="detail-body">{project.problem}</p>
        <p className="detail-body">{project.summary}</p>
      </section>

      <section className="section" aria-labelledby="how-title">
        <h2 className="section-label" id="how-title">
          How it works
        </h2>
        <ol className="detail-steps">
          {project.howItWorks.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="stack-title">
        <h2 className="section-label" id="stack-title">
          Stack
        </h2>
        <ul className="pills">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <div className="detail-foot">
        <Link href="/projects">&#8592; All work</Link>
        <Link href={`/projects/${next.slug}`}>Next: {next.name} &#8594;</Link>
      </div>

      <ContactSection />
    </main>
  );
}
