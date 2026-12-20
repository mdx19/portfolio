import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { EducationCard, ExperienceCard } from "@/components/ExperienceCard";
import { PageHead } from "@/components/PageHead";
import { SkillsCard } from "@/components/SkillsCard";
import { education, experience } from "@/content/experience";
import { about } from "@/content/profile";
import { shareMeta } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: about.lede,
  ...shareMeta(`About — Madhav Chotaliya`, about.lede),
};

export default function AboutPage() {
  return (
    <main id="main">
      <PageHead title={about.title} lede={about.lede} />

      <section className="section" aria-labelledby="story-title">
        <h2 className="section-label" id="story-title">
          The short version
        </h2>
        <div>
          {about.paragraphs.map((paragraph) => (
            <p className="detail-body" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="experience-title">
        <h2 className="section-label" id="experience-title">
          Experience
        </h2>
        <div className="cards">
          {experience.map((entry) => (
            <ExperienceCard key={entry.company} entry={entry} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="education-title">
        <h2 className="section-label" id="education-title">
          Education
        </h2>
        <div className="cards">
          {education.map((entry) => (
            <EducationCard key={entry.school} entry={entry} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="skills-title">
        <h2 className="section-label" id="skills-title">
          Skills
        </h2>
        <SkillsCard />
      </section>

      <ContactSection />
    </main>
  );
}
