import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { EducationCard, ExperienceCard } from "@/components/ExperienceCard";
import { PageHead } from "@/components/PageHead";
import { SkillsCard } from "@/components/SkillsCard";
import { education, experience } from "@/content/experience";
import { about } from "@/content/profile";
import { shareMeta } from "@/content/site";
import { SectionLabel } from "@/components/SectionLabel";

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
        <SectionLabel id="story-title">The short version</SectionLabel>
        <div>
          {about.paragraphs.map((paragraph) => (
            <p className="detail-body" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="experience-title">
        <SectionLabel id="experience-title">Experience</SectionLabel>
        <div className="cards">
          {experience.map((entry) => (
            <ExperienceCard key={entry.company} entry={entry} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="education-title">
        <SectionLabel id="education-title">Education</SectionLabel>
        <div className="cards">
          {education.map((entry) => (
            <EducationCard key={entry.school} entry={entry} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="skills-title">
        <SectionLabel id="skills-title">Skills</SectionLabel>
        <SkillsCard />
      </section>

      <ContactSection />
    </main>
  );
}
