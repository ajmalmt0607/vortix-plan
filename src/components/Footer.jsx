import { NAV_LINKS, FOOTER } from "../data/planData";

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="bg-ink-950 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">
          <div>
            <p className="font-display text-xl font-extrabold text-white tracking-tight">{FOOTER.title}</p>
            <p className="mt-1 text-sm text-ink-400">{FOOTER.subtitle}</p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 max-w-md">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm text-ink-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10">
          <p className="text-xs text-ink-500">{FOOTER.text}</p>
        </div>
      </div>
    </footer>
  );
}
