import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import AppJourney from "@/components/Apps/AppJourney.tsx";
import SectionHeader from "@/components/ui/Section.tsx";
import Reveal from "@/components/ui/Reveal.tsx";
import { catalogStats, getHomeJourneyChapters } from "@/data/apps.ts";

function FeaturedApps(): React.ReactElement {
  const chapters = getHomeJourneyChapters();

  let runningStop = 1;

  return (
    <section id="app-journey" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <SectionHeader
            kicker="~/journey — selected works"
            title="The engineering journey."
            description="Scroll down the road — starting with flagship enterprise & client systems I've architected, followed by my highest-impact personal open-source products."
            className="mb-0 flex-1"
          />
          <Reveal delay={150} className="hidden sm:block mb-1">
            <Link to="/apps" className="btn btn-ghost">
              All {catalogStats.shipped} projects{" "}
              <FiArrowRight className="text-base" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 sm:mt-20 space-y-24 sm:space-y-28">
          {chapters.map((chapter) => {
            const chapterStart = runningStop;
            runningStop += chapter.items.length;

            return (
              <div key={chapter.id}>
                <Reveal>
                  <div className="mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-line pb-6">
                    <div>
                      <span className="kicker">{chapter.kicker}</span>
                      <h3 className="h-display mt-3 text-2xl sm:text-4xl text-ink">
                        {chapter.title}
                      </h3>
                      <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-mute leading-relaxed">
                        {chapter.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-faint shrink-0">
                      {String(chapter.items.length).padStart(2, "0")} stops
                    </span>
                  </div>
                </Reveal>

                <AppJourney items={chapter.items} startIndex={chapterStart} />
              </div>
            );
          })}
        </div>

        {/* Full catalog CTA */}
        <Reveal className="mt-16 sm:mt-20">
          <div className="card !rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 bg-card/85 backdrop-blur-sm">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-accent">
                // keep exploring
              </p>
              <p className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-ink">
                {catalogStats.professional} enterprise builds &amp;{" "}
                {catalogStats.personal} open-source apps in the full catalog.
              </p>
            </div>
            <Link to="/apps" className="btn btn-solid shrink-0">
              Explore all {catalogStats.shipped} projects{" "}
              <FiArrowRight className="text-base" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default FeaturedApps;
