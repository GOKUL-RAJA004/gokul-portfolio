import { EDUCATION } from '../data/constants.js'
import { Reveal } from './AnimationWrappers.jsx'
import { FiBookOpen, FiMapPin } from 'react-icons/fi'

export default function Education() {
  return (
    <section id="education" className="relative border-t border-[#202D43]/80 bg-[#030F1B]/35">
      <div className="section-shell">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="section-eyebrow mb-3">04 // EDUCATION</p>
              <h2 className="section-heading">
                Academic <span className="accent-gradient-text">Foundation</span>
              </h2>
            </div>
            <p className="text-[#A6B0C3] max-w-md text-sm sm:text-base leading-relaxed">
              Bridging engineering rigor in Information Technology with strategic perspective in Business Administration.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.degree} delay={idx * 0.12}>
              <article className="editorial-panel p-7 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="w-10 h-10 rounded-xl border border-[#202D43] bg-[#020711]/75 flex items-center justify-center text-[#35D5E8]">
                      <FiBookOpen size={18} />
                    </span>

                    {edu.status ? (
                      <span className="text-xs px-3 py-1 rounded-full border border-[#8B7CFF]/45 bg-[#100A23]/80 text-[#35D5E8]">
                        {edu.status}
                      </span>
                    ) : (
                      <span className="text-xs px-3 py-1 rounded-full border border-[#202D43] bg-[#020711]/75 text-[#A6B0C3]">
                        {edu.period}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-[#F4F6FC] leading-snug mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-base text-[#8B7CFF] font-medium mb-2">
                    {edu.institution}
                  </p>

                  {edu.location && (
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#A6B0C3] mb-4">
                      <FiMapPin size={12} />
                      {edu.location}
                    </p>
                  )}

                  <p className="text-sm text-[#A6B0C3] leading-relaxed mt-2">
                    {edu.focus}
                  </p>
                </div>

                {edu.grade && (
                  <div className="mt-6 pt-4 border-t border-[#202D43]/75 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-[#A6B0C3]">
                      Academic Standing
                    </span>
                    <span className="text-xs font-semibold text-[#35D5E8]">
                      {edu.grade}
                    </span>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
