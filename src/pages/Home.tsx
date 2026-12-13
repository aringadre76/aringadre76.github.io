import { Link } from "react-router-dom";
import { experiences, projects } from "../content";
import { Icon, SocialLinks } from "../components/ui";

function SelectedProjects() {
  return (
    <section id="selected-projects" className="wrap home-section">
      <div className="section-heading">
        <h2>Selected projects</h2>
        <Link className="text-link" to="/projects">
          All projects <Icon name="arrow" />
        </Link>
      </div>
      <div className="selection">
        {projects.map(({ title, description, links, feature }) => {
          if (!feature) return null;
          const primary = links.find(({ label }) => label === feature.link) ?? links[0];
          return (
            <article className="feature" key={title}>
              <div className="feature-art">
                <img src={"/art/" + feature.image + ".webp"} alt="" width="900" height="540" />
              </div>
              <h3>
                <a href={primary.url} target="_blank" rel="noopener noreferrer">
                  {title}
                  <span className="sr-only"> ({primary.label}, opens in a new tab)</span>
                  <Icon name="external" />
                </a>
              </h3>
              <p>{description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="panorama" aria-hidden="true">
          <div className="bridge">
            <img src="/art/golden-gate.webp" alt="" width="2080" height="1080" fetchPriority="high" />
            <svg viewBox="0 0 1040 540" preserveAspectRatio="none" className="light-trail">
              <defs>
                <linearGradient id="trail">
                  <stop stopColor="#3bdcff" stopOpacity="0" />
                  <stop offset="1" stopColor="white" />
                </linearGradient>
              </defs>
              <g>
                <path d="M-92 16 0 -1.5V1.5Z" fill="url(#trail)" />
                <circle r="2.2" fill="white" />
              </g>
            </svg>
          </div>
        </div>
        <div className="wrap hero-inner">
          <p className="availability">Open to opportunities</p>
          <h1>Arin Gadre<span aria-hidden="true">.</span></h1>
          <p className="role">Software &amp; ML Engineer</p>
          <p className="intro">
            I build web apps and machine learning tools. I’m pursuing a master’s
            in Applied Data Intelligence at San José State University.
          </p>
          <div className="hero-actions">
            <a className="button" href="#selected-projects">
              View projects <Icon name="down" />
            </a>
            <SocialLinks />
          </div>
        </div>
      </section>
      <SelectedProjects />
      <section className="wrap home-section experience-overview">
        <div className="section-heading">
          <h2>Experience</h2>
          <Link className="text-link" to="/experience">
            View details<span className="sr-only"> of my experience</span> <Icon name="arrow" />
          </Link>
        </div>
        <ul>
          {experiences.map(({ company, title, period }) => (
            <li key={company}>
              <h3>{company}</h3>
              <p>{title}</p>
              <span>{period}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
