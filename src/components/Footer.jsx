import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { NAV_LINKS, SOCIAL_LINKS } from '../data/constants.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#202D43] bg-[#020711]/95">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#202D43]/75">
          <div>
            <p className="text-lg font-semibold text-[#F4F6FC] tracking-tight">
              GOKUL <span className="text-[#8B7CFF] font-normal">— Developer. Designer. Innovator.</span>
            </p>
            <p className="text-sm text-[#A6B0C3] mt-1">
              Technology meets creativity. Ideas become digital experiences.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="text-sm text-[#A6B0C3] hover:text-[#35D5E8] transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#A6B0C3]/80">
            © {year} GOKUL RAJA G // {SOCIAL_LINKS.location}
          </p>

          <div className="flex items-center gap-3">
            {[
              { icon: FiGithub, href: SOCIAL_LINKS.github, label: 'GitHub' },
              { icon: FiLinkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
              { icon: FiMail, href: `mailto:${SOCIAL_LINKS.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={label === 'Email' ? undefined : '_blank'}
                rel={label === 'Email' ? undefined : 'noopener noreferrer'}
                aria-label={label}
                className="w-9 h-9 rounded-lg border border-[#202D43] bg-[#100A23]/75 flex items-center justify-center text-[#A6B0C3] hover:text-[#F4F6FC] hover:border-[#35D5E8] transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
