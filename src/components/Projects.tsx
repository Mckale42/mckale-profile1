import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionEyebrow from "./SectionEyebrow";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <section className="relative z-20 min-h-screen bg-[#121212] px-6 py-28 text-white md:px-8 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionEyebrow label="Selected Works" accentClassName="text-white/40" lineClassName="bg-white/20" className="mb-8 md:mb-12" />

        <div className="mb-14 max-w-3xl">
          <h2 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Work presented as polished product worlds, not flat thumbnails.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/55 md:text-lg">
            Each project card is treated like a visual environment with its own atmosphere, stronger hierarchy, and a cleaner reading path.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          {projects.map((proj) => (
            <article
              key={proj.id}
              className="group relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-[0_28px_80px_rgba(0,0,0,0.32)] transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
            >
              <div className="relative aspect-[1.05/1] min-h-[420px] md:min-h-[460px]">
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  className="absolute inset-0 z-0 object-cover opacity-62 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-78"
                  style={{ objectPosition: proj.objectPosition }}
                />

                <div className={`absolute inset-0 z-[1] bg-gradient-to-br ${proj.accent}`} />
                <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(7,7,9,0.12)_0%,rgba(7,7,9,0.38)_45%,rgba(7,7,9,0.78)_100%)]" />
                <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.05),transparent_30%)]" />
                <div className="absolute inset-0 z-[1] bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:36px_36px] opacity-20 mix-blend-soft-light" />

                <div className="absolute inset-x-5 top-5 z-[2] flex items-center justify-between md:inset-x-7 md:top-7">
                  <span className="rounded-full border border-white/12 bg-black/30 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-white/60 backdrop-blur-md md:text-[11px]">
                    Selected Work
                  </span>
                  <span className="text-xs font-medium text-white/28 md:text-sm">
                    {String(proj.id).padStart(2, "0")}
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-5 z-[2] md:inset-x-7 md:bottom-7">
                  <div className="rounded-[1.6rem] border border-white/12 bg-black/45 p-5 backdrop-blur-xl transition-all duration-500 group-hover:border-white/18 group-hover:bg-black/50 md:p-6">
                    <div className="mb-4 flex items-start justify-between gap-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/55 md:text-xs">
                        {proj.category}
                      </p>
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/14 bg-white/8 text-white/85 transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-white group-hover:text-black">
                        <ArrowUpRight size={22} strokeWidth={2.2} />
                      </div>
                    </div>

                    <h4 className="max-w-xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
                      {proj.title}
                    </h4>

                    <p className="mt-3 max-w-lg text-sm leading-6 text-white/58 md:text-[15px]">
                      {proj.summary}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
