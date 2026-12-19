import type { EducationEntry, ExperienceEntry } from "@/content/experience";
import { CalendarIcon } from "./Icons";

export function ExperienceCard({ entry }: { entry: ExperienceEntry }) {
  return (
    <article className="card">
      <div className="card-head">
        <h3 className="card-title">
          {entry.company}{" "}
          <span className="badge" aria-hidden="true">
            {entry.badge}
          </span>
        </h3>
      </div>
      <div className="card-meta">
        <p className="role-title">{entry.role}</p>
        <p className="card-dates">
          <CalendarIcon />
          {entry.dates}
        </p>
      </div>
      <ul className="role-points">
        {entry.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

export function EducationCard({ entry }: { entry: EducationEntry }) {
  return (
    <article className="card">
      <div className="card-head">
        <h3 className="card-title">
          {entry.school}{" "}
          <span className="badge" aria-hidden="true">
            {entry.badge}
          </span>
        </h3>
      </div>
      <div className="card-meta">
        <p className="role-title">{entry.degree}</p>
        <p className="card-dates">
          <CalendarIcon />
          {entry.dates}
        </p>
      </div>
      <p className="role-note">{entry.note}</p>
    </article>
  );
}
