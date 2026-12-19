import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { ListeningCard } from "@/components/ListeningCard";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />

      <section className="section" id="work" aria-labelledby="work-title">
        <h2 className="section-label" id="work-title">
          Selected Work
        </h2>
        <div className="cards">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <ContactSection />

      <ListeningCard />
    </main>
  );
}
