import { Fragment } from "react";
import { skills } from "@/content/skills";

/**
 * Skills rows. Each comma-separated term is kept on one line so hyphenated
 * names like "scikit-learn" never break in the middle.
 */
export function SkillsCard() {
  return (
    <div className="card skills">
      {skills.map((row) => (
        <div className="skill-row" key={row.key}>
          <p className="skill-key">{row.key}</p>
          <p className="skill-val">
            {row.value.split(", ").map((term, index) => (
              <Fragment key={term}>
                {index > 0 ? ", " : null}
                <span className="term">{term}</span>
              </Fragment>
            ))}
          </p>
        </div>
      ))}
    </div>
  );
}
