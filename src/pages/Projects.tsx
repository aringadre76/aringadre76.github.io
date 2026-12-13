import { useState } from "react";
import { projects, type Project } from "../content";
import { Icon, PageTitle } from "../components/ui";

const categories = ["All", "Web", "Data & AI", "Systems"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<"All" | Project["category"]>("All");
  const visible = projects.filter((project) => filter === "All" || project.category === filter);

  return (
    <>
      <PageTitle title="Projects" />
      <section aria-label="Project directory" className="wrap page">
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{visible.length} projects</p>
        <div className="project-directory">
          {visible.map(({ title, description, tech, links }) => (
            <article key={title} className="entry">
              <h2>{title}</h2>
              <div>
                <p>{description}</p>
                {tech && <p className="technology">{tech}</p>}
                <ul className="project-links">
                  {links.map(({ label, url }) => (
                    <li key={url}>
                      <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">
                        {label}<span className="sr-only"> for {title}</span>
                        <Icon name="external" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
