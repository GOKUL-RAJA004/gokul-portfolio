import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SKILL_GROUPS } from '../data/constants.js'
import { Reveal } from './AnimationWrappers.jsx'

export default function Skills() {
  const [selectedGroup, setSelectedGroup] = useState('all')

  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedGroup)

  return (
    <section id="skills" className="relative border-t border-[#202D43]/80 bg-[#030F1B]/35">
      <div className="section-shell">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="section-eyebrow mb-3">02 // CAPABILITIES</p>
              <h2 className="section-heading">
                Technical <span className="accent-gradient-text">Architecture</span>
              </h2>
            </div>
            <p className="text-[#A6B0C3] max-w-md text-sm sm:text-base leading-relaxed">
              A structured stack spanning software engineering, applied AI/ML, databases, UI/UX design, and production tooling.
            </p>
          </div>
        </Reveal>

        {/* Interactive Category Filter */}
        <Reveal delay={0.1}>
          <div
            className="flex flex-wrap gap-2 mb-10"
            role="tablist"
            aria-label="Filter technical skills by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
              className={`px-3.5 py-2 rounded-lg text-xs transition-all cursor-pointer ${
                selectedGroup === 'all'
                  ? 'bg-[#4169E1]/25 text-[#35D5E8] border border-[#4169E1]/65'
                  : 'bg-[#100A23]/65 text-[#A6B0C3] border border-[#202D43] hover:text-[#F4F6FC] hover:border-[#8B7CFF]/60'
              }`}
            >
              ALL_DOMAINS ({SKILL_GROUPS.length})
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedGroup === group.id}
                onClick={() => setSelectedGroup(group.id)}
                className={`px-3.5 py-2 rounded-lg text-xs transition-all cursor-pointer ${
                  selectedGroup === group.id
                    ? 'bg-[#4169E1]/25 text-[#35D5E8] border border-[#4169E1]/65'
                    : 'bg-[#100A23]/65 text-[#A6B0C3] border border-[#202D43] hover:text-[#F4F6FC] hover:border-[#8B7CFF]/60'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Skills Matrix */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="editorial-panel p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] tracking-widest text-[#8B7CFF]">
                      {group.code}
                    </span>
                    <span className="text-[11px] text-[#A6B0C3]">
                      {group.items.length} items
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#F4F6FC] mb-2">
                    {group.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A6B0C3] leading-relaxed mb-5">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#202D43]/75">
                  {group.items.map((item) => (
                    <span key={item} className="tech-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
