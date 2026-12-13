import { Icon, PageTitle } from "../components/ui";

export default function Resume() {
  return (
    <>
      <PageTitle title="Resume" />
      <div className="wrap page">
        <p className="lead">
          My experience, education, technical skills, and selected projects in one PDF.
        </p>
        <div className="resume-actions">
          <a className="button" href="/resume.pdf" download="Arin-Gadre-Resume.pdf">
            Download resume <Icon name="download" />
          </a>
          <a className="text-link" href="/resume.pdf" target="_blank" rel="noopener">
            Open PDF <Icon name="external" />
          </a>
        </div>
      </div>
    </>
  );
}
