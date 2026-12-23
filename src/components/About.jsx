import { ABOUT } from '../data/constants.js'
import { Reveal } from './AnimationWrappers.jsx'

export default function About() {
  return (
    <section id="about" className="relative border-t border-[#202D43]/80">
      <div className="section-shell">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="section-eyebrow mb-4">{ABOUT.eyebrow}</p>
              <h2 className="section-heading mb-8">{ABOUT.headline}</h2>
            </Reveal>

            <div className="space-y-5 text-[#A6B0C3] text-base sm:text-lg leading-relaxed">
              {ABOUT.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={0.08 * (index + 1)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Focus Index (Editorial List) */}
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="editorial-panel p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-[#202D43] pb-4 mb-2">
                  <span className="text-xs uppercase tracking-widest text-[#A6B0C3]">
                    Core Focus Areas
                  </span>
                  <span className="text-xs text-[#35D5E8]">01 — 05</span>
                </div>

                <div className="divide-y divide-[#202D43]/75">
                  {ABOUT.pillars.map((pillar) => (
                    <div
                      key={pillar.index}
                      className="py-4 first:pt-3 last:pb-1 group transition-colors"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-xs text-[#8B7CFF] group-hover:text-[#35D5E8] transition-colors shrink-0">
                          {pillar.index}
                        </span>
                        <div>
                          <h3 className="text-base font-semibold text-[#F4F6FC] group-hover:text-[#35D5E8] transition-colors">
                            {pillar.title}
                          </h3>
                          <p className="text-sm text-[#A6B0C3] mt-1 leading-relaxed">
                            {pillar.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
