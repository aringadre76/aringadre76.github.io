export const pages = [
  { path: "/", label: "Home" },
  { path: "/projects", label: "Projects" },
  { path: "/experience", label: "Experience" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
  { path: "/resume", label: "Resume" },
] as const;

export function pageTitle(pathname: string) {
  if (pathname === "/") return "Arin Gadre | Software & ML Engineer";
  const path = pathname.replace(/\/$/, "");
  const page = pages.find((item) => item.path === path);
  return (page?.label ?? "Page not found") + " | Arin Gadre";
}
