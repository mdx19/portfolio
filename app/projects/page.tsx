import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { PageHead } from "@/components/PageHead";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";
import { shareMeta } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Three projects by Madhav Chotaliya: RAG Arena, Neuro Trace and the Policy Q&A Assistant.",
  ...shareMeta(
    "Work — Madhav Chotaliya",
    "Three projects by Madhav Chotaliya: RAG Arena, Neuro Trace and the Policy Q&A Assistant.",
  ),
};

export default function ProjectsPage() {
  return (
    <main id="main">
      <PageHead
        title="Work"
        lede="Three projects, each with its code on GitHub. Open one for the problem it solves and how it works."
      />

      <section className="section" aria-label="All projects">
        <div className="cards">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
