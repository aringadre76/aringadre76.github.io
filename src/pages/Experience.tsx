import { experiences } from "../content";
import { PageTitle } from "../components/ui";

export default function Experience() {
  return (
    <>
      <PageTitle title="Experience" />
      <div className="wrap page jobs">
        {experiences.map(({ title, company, period, bullets }) => (
          <article className="entry" key={company}>
            <div>
              <h2>{company}</h2>
              <p className="period">{period}</p>
            </div>
            <div>
              <h3>{title}</h3>
              <ul>
                {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
