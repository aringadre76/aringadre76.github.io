import { contactLinks } from "../content";

const icons = {
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  external: <path d="M5 19 19 5M6 5h13v13" />,
  down: <path d="M12 4v16m-6-6 6 6 6-6" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />,
  menu: <path d="M3 8h18M3 16h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  email: (
    <>
      <rect x="2" y="4.5" width="20" height="15" rx="2.5" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  github: (
    <path fill="currentColor" stroke="none" d="M12 .9a11.35 11.35 0 0 0-3.59 22.12c.57.1.78-.25.78-.55v-2.11c-3.16.69-3.83-1.34-3.83-1.34-.51-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.29.94.1-.73.4-1.23.72-1.52-2.52-.28-5.18-1.26-5.18-5.61 0-1.24.45-2.25 1.17-3.04-.12-.29-.5-1.44.11-3 0 0 .96-.3 3.12 1.16a10.9 10.9 0 0 1 5.69 0c2.17-1.46 3.12-1.16 3.12-1.16.62 1.56.23 2.71.12 3 .73.79 1.17 1.8 1.17 3.04 0 4.36-2.66 5.32-5.19 5.6.41.36.77 1.05.77 2.11v3.11c0 .3.21.66.78.55A11.35 11.35 0 0 0 12 .9Z" />
  ),
  linkedin: (
    <path fill="currentColor" fillRule="evenodd" stroke="none" d="M3.1 1.5h17.8a1.6 1.6 0 0 1 1.6 1.6v17.8a1.6 1.6 0 0 1-1.6 1.6H3.1a1.6 1.6 0 0 1-1.6-1.6V3.1a1.6 1.6 0 0 1 1.6-1.6Zm3.26 2.84a1.82 1.82 0 1 0 0 3.64 1.82 1.82 0 0 0 0-3.64ZM4.8 9.43h3.12v9.99H4.8Zm5.1 0h2.99v1.37h.04c.42-.8 1.44-1.64 2.96-1.64 3.16 0 3.74 2.08 3.74 4.79v5.47h-3.1v-4.85c0-1.16-.03-2.65-1.62-2.65-1.61 0-1.86 1.26-1.86 2.56v4.94H9.9Z" />
  ),
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      aria-hidden="true"
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}

export function SocialLinks() {
  return (
    <div className="social-links">
      {contactLinks.map(({ icon, title, href }) => (
        <a key={icon} href={href} aria-label={title} title={title}>
          <Icon name={icon} />
        </a>
      ))}
    </div>
  );
}

export function PageTitle({ title }: { title: string }) {
  return (
    <div className="page-title">
      <h1 className="wrap">{title}<span aria-hidden="true">.</span></h1>
    </div>
  );
}
