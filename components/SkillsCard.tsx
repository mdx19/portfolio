import { skills } from "@/content/skills";

/** One line of pills, so the page keeps the facts without the CV grid. */
export function SkillsCard() {
  return (
    <div className="card skills skills--compact">
      <p className="tech-label">Day to day</p>
      <ul className="pills">
        {skills.map((term) => (
          <li key={term}>{term}</li>
        ))}
      </ul>
    </div>
  );
}
