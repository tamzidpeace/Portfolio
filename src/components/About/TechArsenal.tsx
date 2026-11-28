import React from "react";
import Reveal from "@/components/ui/Reveal.tsx";
import SectionHeader from "@/components/ui/Section.tsx";
import { profile } from "@/data/profile.ts";

const groups = [
  { title: "Languages", items: profile.stack.languages },
  { title: "Frameworks", items: profile.stack.frameworks },
  { title: "Data & Ops", items: profile.stack.dataAndOps },
  { title: "Craft", items: profile.stack.craft },
];

function TechArsenal(): React.ReactElement {
  return (
    <section>
      <SectionHeader
        kicker="~/stack"
        title="The arsenal."
        description="Tools that ship the catalog and the client work — battle-tested on 45+ delivered projects."
      />

      <div className="grid sm:grid-cols-2 gap-5">
        {groups.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 80}>
            <div className="card p-7 h-full">
              <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint mb-5">
                // {group.title.toLowerCase()}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip !text-[0.72rem]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default TechArsenal;
