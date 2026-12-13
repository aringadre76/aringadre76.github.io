import { Link } from "react-router-dom";
import { Icon, PageTitle } from "./components/ui";

export default function NotFound() {
  return (
    <>
      <PageTitle title="Page not found" />
      <div className="wrap page">
        <p className="lead">That link doesn’t point to a page on my site.</p>
        <Link className="button" to="/">Back home <Icon name="arrow" /></Link>
      </div>
    </>
  );
}
