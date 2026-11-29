import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import AppCard from "@/components/Apps/AppCard.tsx";
import SectionHeader from "@/components/ui/Section.tsx";
import Reveal from "@/components/ui/Reveal.tsx";
import { getFeaturedApps, catalogStats } from "@/data/apps.ts";

function FeaturedApps(): React.ReactElement {
  const featured = getFeaturedApps(3);

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <SectionHeader
            kicker="~/catalog — selected"
            title="Apps I'm shipping."
            description="Free, open-source software — built for people, not for ads. Every release lands here first."
            className="mb-0 flex-1"
          />
          <Reveal delay={150} className="hidden sm:block mb-1">
            <Link to="/apps" className="btn btn-ghost">
              All {catalogStats.shipped} apps <FiArrowRight className="text-base" />
            </Link>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12 sm:mt-16">
          {featured.map((app, i) => (
            <Reveal key={app.slug} delay={i * 90}>
              <AppCard app={app} index={i} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 sm:hidden text-center">
          <Link to="/apps" className="btn btn-ghost">
            All {catalogStats.shipped} apps <FiArrowRight className="text-base" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default FeaturedApps;
