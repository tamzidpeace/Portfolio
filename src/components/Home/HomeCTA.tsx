import { AiFillGithub } from "react-icons/ai";
import { FiMail } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal.tsx";
import { profile } from "@/data/profile.ts";

function HomeCTA(): React.ReactElement {
  return (
    <section className="pb-4">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="card relative overflow-hidden p-10 sm:p-16 text-center">
            <div className="absolute inset-0 glow-accent pointer-events-none" aria-hidden="true" />
            <div className="relative">
              <span className="kicker justify-center mb-6">// say hello</span>
              <h2 className="h-display text-3xl sm:text-5xl text-ink">
                Building something interesting?
                <br className="hidden sm:block" /> Let's talk.
              </h2>
              <p className="mt-5 text-mute max-w-xl mx-auto leading-relaxed">
                Open-source collaborations, full-stack work, or just a good
                conversation about shipping software.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3.5">
                <a href={profile.socials.email} className="btn btn-solid">
                  <FiMail className="text-base" /> {profile.email}
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <AiFillGithub className="text-base" /> GitHub
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default HomeCTA;
