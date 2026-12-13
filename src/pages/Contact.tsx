import { contactLinks } from "../content";
import { Icon, PageTitle } from "../components/ui";

export default function Contact() {
  return (
    <>
      <PageTitle title="Get in touch" />
      <div className="wrap page contact">
        <p className="lead">
          I’m open to software engineering and machine learning roles.
          Email is the best way to reach me.
        </p>
        <ul className="contact-list">
          {contactLinks.map(({ icon, title, href, value }) => (
            <li key={icon}>
              <a href={href}>
                <Icon name={icon} />
                <strong>{title}</strong>
                <span>{value}</span>
                <Icon name="external" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
