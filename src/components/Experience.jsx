import { EXPERIENCE, SOCIAL_LINKS } from '../data/constants.js'
import { Reveal } from './AnimationWrappers.jsx'
import { FiBriefcase, FiDownload, FiMapPin } from 'react-icons/fi'

export default function Experience() {
  return (
    <section id="experience" className="relative border-t border-[#202D43]/80">
      <div className="section-shell">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="section-eyebrow mb-3">03 // EXPERIENCE</p>
              <h2 className="section-heading">
                Professional <span className="accent-gradient-text">Timeline</span>
              </h2>
            </div>
            <p className="text-[#A6B0C3] max-w-md text-sm sm:text-base leading-relaxed">
              Verified industry experience across creative leadership, WordPress web operations, and search optimization.
            </p>
          </div>
        </Reveal>

        {/* Refined Editorial Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l border-[#202D43] space-y-10">
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={item.role} delay={idx * 0.12}>
              <article className="relative editorial-panel p-6 sm:p-8">
                {/* Timeline Node */}
                <span
                  className="absolute -left-[31px] sm:-left-[47px] top-8 w-3 h-3 rounded-full bg-[#35D5E8] ring-4 ring-[#020711]"
                  aria-hidden="true"
                />

                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-[#202D43]">
                  <div>
                    <div className="flex items-center gap-2.5 text-xs text-[#35D5E8] mb-2">
                      <FiBriefcase size={13} />
                      <span>{item.type}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#F4F6FC]">
                      {item.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-[#A6B0C3]">
                      <span className="font-medium text-[#8B7CFF]">{item.organization}</span>
                      <span className="text-[#202D43]">•</span>
                      <span className="inline-flex items-center gap-1.5 text-[#A6B0C3]">
                        <FiMapPin size={13} className="text-[#35D5E8]" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <span className="self-start text-xs px-3.5 py-1.5 rounded-full border border-[#202D43] bg-[#020711]/75 text-[#35D5E8] whitespace-nowrap">
                    {item.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {item.responsibilities.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#F4F6FC]/90 leading-relaxed"
                    >
                      <span className="text-xs text-[#8B7CFF] mt-1.5 shrink-0">
                        0{pIdx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Resume Download CTA */}
        <Reveal delay={0.2}>
          <div className="mt-10 pt-8 border-t border-[#202D43]/80 flex justify-start">
            <a
              href={SOCIAL_LINKS.resumeUrl}
              download="Gokul_Raja_G_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-studio-primary"
            >
              <FiDownload size={16} />
              Download Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
