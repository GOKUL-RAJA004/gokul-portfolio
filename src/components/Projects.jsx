import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowUpRight, FiGithub, FiX } from 'react-icons/fi'
import { PROJECT_CATEGORIES } from '../data/constants.js'
import { Reveal } from './AnimationWrappers.jsx'

function ProjectCard({ project, featured = false, onSelect }) {
  return (
    <article
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(project)
        }
      }}
      className={`editorial-panel overflow-hidden group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5E8] ${
        featured
          ? 'grid lg:grid-cols-12 items-stretch'
          : 'flex flex-col h-full'
      }`}
    >
      {/* Thumbnail Container */}
      <div
        className={`relative overflow-hidden bg-[#020711] ${
          featured
            ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[360px]'
            : 'aspect-[16/10]'
        }`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#020711]/80 via-transparent to-transparent opacity-65"
          aria-hidden="true"
        />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="text-xs px-2.5 py-1 rounded-md bg-[#020711]/85 backdrop-blur-md border border-[#202D43] text-[#35D5E8]">
            {project.number}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        className={`p-6 sm:p-8 flex flex-col justify-between ${
          featured ? 'lg:col-span-5' : 'flex-1'
        }`}
      >
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[#8B7CFF] block mb-2">
            {project.category}
          </span>
          <h3 className="text-xl sm:text-2xl font-semibold text-[#F4F6FC] group-hover:text-[#35D5E8] transition-colors leading-snug mb-3">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-[#A6B0C3] leading-relaxed mb-6">
            {project.description}
          </p>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-[#202D43]/75 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#35D5E8] group-hover:text-[#F4F6FC] transition-colors">
              View Architecture
              <FiArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`View ${project.title} on GitHub`}
                className="p-2 rounded-lg text-[#A6B0C3] hover:text-[#F4F6FC] hover:bg-[#100A23]/80 transition-colors"
              >
                <FiGithub size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (!project) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-2xl bg-[#030F1B] border border-[#202D43] overflow-hidden shadow-2xl my-auto"
      >
        <div className="relative aspect-[16/9] bg-[#020711]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#020711]/85 backdrop-blur-md border border-[#202D43] text-[#F4F6FC] hover:border-[#35D5E8] flex items-center justify-center cursor-pointer transition-colors"
          >
            <FiX size={18} />
          </button>
          <span className="absolute bottom-4 left-6 text-xs px-3 py-1 rounded-md bg-[#020711]/85 border border-[#202D43] text-[#35D5E8]">
            PROJECT {project.number} // {project.category}
          </span>
        </div>

        <div className="p-6 sm:p-8">
          <h3 id="modal-project-title" className="text-2xl sm:text-3xl font-bold text-[#F4F6FC] mb-4">
            {project.title}
          </h3>
          <p className="text-[#A6B0C3] text-base leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="mb-6">
            <h4 className="text-xs uppercase tracking-widest text-[#35D5E8] mb-3">
              Key Technical Highlights
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#F4F6FC]/90">
                  <span className="text-xs text-[#8B7CFF] mt-1">0{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#202D43]">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-studio-primary"
            >
              <FiGithub size={16} />
              View on GitHub
            </a>
            <button
              type="button"
              onClick={onClose}
              className="btn-studio-secondary"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="relative border-t border-[#202D43]/80">
      <div className="section-shell">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="section-eyebrow mb-3">05 // SELECTED WORK</p>
              <h2 className="section-heading">
                Featured <span className="accent-gradient-text">Projects</span>
              </h2>
            </div>
            <p className="text-[#A6B0C3] max-w-md text-sm sm:text-base leading-relaxed">
              Practical software platforms, machine learning pipelines, and IoT systems built with clarity and purpose.
            </p>
          </div>
        </Reveal>

        <div className="space-y-20">
          {PROJECT_CATEGORIES.map((category) => (
            <div key={category.id}>
              <Reveal>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 mb-8 border-b border-[#202D43]">
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#F4F6FC]">
                    {category.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A6B0C3]">
                    {category.subtitle}
                  </p>
                </div>
              </Reveal>

              {category.id === 'software-ai' ? (
                <div className="space-y-6">
                  {/* Featured Wide Card for 01 */}
                  <Reveal>
                    <ProjectCard
                      project={category.projects[0]}
                      featured
                      onSelect={setSelectedProject}
                    />
                  </Reveal>

                  {/* Asymmetric 2-Column Pair for 02 & 03 */}
                  <div className="grid md:grid-cols-12 gap-6">
                    <div className="md:col-span-7">
                      <Reveal delay={0.08} className="h-full">
                        <ProjectCard
                          project={category.projects[1]}
                          onSelect={setSelectedProject}
                        />
                      </Reveal>
                    </div>
                    <div className="md:col-span-5">
                      <Reveal delay={0.14} className="h-full">
                        <ProjectCard
                          project={category.projects[2]}
                          onSelect={setSelectedProject}
                        />
                      </Reveal>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid md:grid-cols-12 gap-6">
                  <div className="md:col-span-7">
                    <Reveal className="h-full">
                      <ProjectCard
                        project={category.projects[0]}
                        onSelect={setSelectedProject}
                      />
                    </Reveal>
                  </div>
                  <div className="md:col-span-5">
                    <Reveal delay={0.1} className="h-full">
                      <ProjectCard
                        project={category.projects[1]}
                        onSelect={setSelectedProject}
                      />
                    </Reveal>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
