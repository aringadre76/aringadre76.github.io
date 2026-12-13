import { useEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import { Icon, SocialLinks } from "./components/ui";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";
import Resume from "./pages/Resume";
import NotFound from "./NotFound";
import { pages, pageTitle } from "./routes";

const views = { Home, Projects, Experience, About, Contact, Resume };
const navigation = pages.filter(({ path }) => path !== "/resume");

function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header">
      <nav
        className="wrap nav"
        aria-label="Main"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <Link to="/" className="brand" aria-label="Arin Gadre home">
          <img src="/favicon.svg" width="64" height="64" alt="" />
        </Link>
        <button
          ref={toggle}
          className="nav-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <div id="navigation" className={open ? "nav-links open" : "nav-links"}>
          {navigation.map(({ label, path }) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
        </div>
        <a className="nav-resume" href="/resume.pdf" target="_blank" rel="noopener">
          Resume <Icon name="external" />
        </a>
      </nav>
    </header>
  );
}

function Portfolio() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = pageTitle(pathname);
    if (!hash && navigationType !== "POP") {
      window.scrollTo({ top: 0, behavior: "instant" });
      main.current?.focus({ preventScroll: true });
    }
  }, [pathname, hash, navigationType]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation key={pathname} />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          {pages.map(({ path, label }) => (
            <Route key={path} path={path} Component={views[label]} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <p>© {new Date().getFullYear()} Arin Gadre</p>
          <Link to="/resume">Resume</Link>
          <Link to="/contact">Contact</Link>
          <SocialLinks />
        </div>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Portfolio />
    </BrowserRouter>
  );
}
