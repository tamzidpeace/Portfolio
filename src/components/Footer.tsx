import React from "react";
import { Link } from "react-router-dom";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { SiMinutemailer } from "react-icons/si";
import { profile } from "@/data/profile.ts";

const socialLinks = [
  { icon: AiFillGithub, url: profile.socials.github, label: "GitHub" },
  { icon: FaLinkedinIn, url: profile.socials.linkedin, label: "LinkedIn" },
  { icon: BsTwitterX, url: profile.socials.x, label: "X (Twitter)" },
  { icon: SiMinutemailer, url: profile.socials.email, label: "Email" },
];

const Footer: React.FC = React.memo(() => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Giant wordmark */}
        <div className="pt-10 overflow-hidden" aria-hidden="true">
          <div className="wordmark text-[13.5vw] sm:text-[9.5vw] leading-none whitespace-nowrap">
            ARAFAT KAMAL
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-line">
          <div>
            <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-faint mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/apps", label: "App catalog" },
                { to: "/blogs", label: "Writing" },
                { to: "/about", label: "About" },
                { to: "/resume", label: "Résumé" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-mute hover:text-accent transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-faint mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm">
              {socialLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-mute hover:text-accent transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-faint mb-4">
              Catalog
            </h4>
            <p className="text-sm text-mute leading-relaxed">
              Every app is free &amp; open source. The pipeline target is
              <span className="text-accent font-semibold"> 300+ </span>
              applications.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-faint mb-4">
              Colophon
            </h4>
            <p className="text-sm text-mute leading-relaxed">
              Built with React, Vite &amp; Tailwind. Set in Space Grotesk &amp;
              JetBrains Mono.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6">
          <p className="font-mono text-[0.7rem] text-faint">
            © {currentYear} Arafat Kamal — all rights reserved.
          </p>
          <p className="font-mono text-[0.7rem] text-faint">
            <span className="text-accent">●</span> {profile.availability}
          </p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;
