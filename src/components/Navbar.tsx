import { useState, useCallback, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AiFillGithub } from "react-icons/ai";
import { BsSun, BsMoonStars } from "react-icons/bs";
import { FiArrowUpRight } from "react-icons/fi";
import { useUIStore } from "@/stores";
import { profile } from "@/data/profile.ts";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/apps", label: "Apps" },
  { path: "/blogs", label: "Writing" },
  { path: "/about", label: "About" },
  { path: "/resume", label: "Résumé" },
];

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useUIStore();

  const handleToggle = useCallback(() => setIsMenuOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-bg/80 backdrop-blur-xl border-b border-line">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Wordmark */}
            <Link
              to="/"
              onClick={closeMenu}
              className="font-display font-bold text-lg tracking-tight text-ink hover:text-accent transition-colors shrink-0"
              aria-label="Home"
            >
              arafat<span className="text-accent">.</span>kamal
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-mono text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive(item.path) ? "text-ink" : "text-faint hover:text-ink"
                  }`}
                >
                  <span className={isActive(item.path) ? "text-accent" : ""}>/</span>
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2.5">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-line text-mute hover:text-ink hover:border-line-strong transition-colors"
              >
                <AiFillGithub className="text-lg" />
              </a>

              <button
                onClick={toggleTheme}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-line text-mute hover:text-ink hover:border-line-strong transition-colors cursor-pointer"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? (
                  <BsSun className="text-sm" />
                ) : (
                  <BsMoonStars className="text-sm" />
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={handleToggle}
                className="md:hidden inline-flex flex-col items-center justify-center w-9 h-9 rounded-full border border-line cursor-pointer"
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                <span
                  className={`block w-4 h-px bg-ink transition-transform duration-300 ${
                    isMenuOpen ? "rotate-45 translate-y-[3px]" : ""
                  }`}
                />
                <span
                  className={`block w-4 h-px bg-ink mt-[5px] transition-transform duration-300 ${
                    isMenuOpen ? "-rotate-45 -translate-y-[3px]" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile overlay menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-bg z-40 flex flex-col">
          <nav className="flex flex-col px-6 pt-10 gap-2" aria-label="Mobile">
            {navItems.map((item, i) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={`group flex items-center justify-between py-4 border-b border-line ${
                  isActive(item.path) ? "text-ink" : "text-mute"
                }`}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <span className="font-display text-3xl font-semibold tracking-tight">
                  <span className="font-mono text-sm text-accent mr-3 align-middle">0{i + 1}</span>
                  {item.label}
                </span>
                <FiArrowUpRight className="text-xl text-faint group-hover:text-accent transition-colors" />
              </Link>
            ))}
          </nav>

          <div className="mt-auto px-6 pb-10 flex items-center gap-4">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost !py-2.5 !px-5"
            >
              <AiFillGithub /> GitHub
            </a>
            <a href={profile.socials.email} className="btn btn-ghost !py-2.5 !px-5">
              Email
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
