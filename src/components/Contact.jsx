import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import {
  FiMail,
  FiMapPin,
  FiSend,
  FiCheck,
  FiAlertCircle,
  FiDownload,
  FiArrowUpRight,
} from 'react-icons/fi'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { SOCIAL_LINKS, CONTACT_CONFIG } from '../data/constants.js'
import { Reveal } from './AnimationWrappers.jsx'

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const isUnconfigured =
      !CONTACT_CONFIG.useEmailJS && CONTACT_CONFIG.formspreeId === 'YOUR_FORMSPREE_ID'

    if (isUnconfigured) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`)
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )
      window.location.href = `mailto:${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
      return
    }

    setStatus('sending')
    try {
      if (CONTACT_CONFIG.useEmailJS) {
        await emailjs.sendForm(
          CONTACT_CONFIG.emailjsServiceId,
          CONTACT_CONFIG.emailjsTemplateId,
          formRef.current,
          CONTACT_CONFIG.emailjsPublicKey
        )
      } else {
        const res = await fetch(`https://formspree.io/f/${CONTACT_CONFIG.formspreeId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
        if (!res.ok) throw new Error('Formspree submission failed')
      }

      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      console.error('Contact form error:', err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className="relative border-t border-[#202D43]/80 bg-[#030F1B]/35">
      <div className="section-shell">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Contact Info */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="section-eyebrow mb-4">06 // CONTACT</p>
              <h2 className="section-heading mb-6">
                Have an idea?{' '}
                <span className="accent-gradient-text">
                  Let&apos;s build something meaningful.
                </span>
              </h2>
              <p className="text-[#A6B0C3] text-base leading-relaxed mb-8">
                Open to software engineering roles, full-stack product collaborations, and design-driven technical initiatives.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-4 mb-8">
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="editorial-panel p-4 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-[#020711]/85 border border-[#202D43] flex items-center justify-center text-[#35D5E8] shrink-0">
                      <FiMail size={17} />
                    </span>
                    <div className="min-w-0">
                      <span className="text-[11px] uppercase tracking-wider text-[#8B7CFF] block">
                        Email
                      </span>
                      <span className="text-sm text-[#F4F6FC] group-hover:text-[#35D5E8] transition-colors truncate block">
                        {SOCIAL_LINKS.email}
                      </span>
                    </div>
                  </div>
                  <FiArrowUpRight
                    size={16}
                    className="text-[#A6B0C3] group-hover:text-[#35D5E8] shrink-0 transition-colors"
                  />
                </a>

                <div className="editorial-panel p-4 flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-[#020711]/85 border border-[#202D43] flex items-center justify-center text-[#35D5E8] shrink-0">
                    <FiMapPin size={17} />
                  </span>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#8B7CFF] block">
                      Location
                    </span>
                    <span className="text-sm text-[#F4F6FC]">
                      {SOCIAL_LINKS.location}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Quick Action Buttons */}
            <Reveal delay={0.18}>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-studio-secondary py-2.5 px-4 text-xs font-mono-tech"
                >
                  <FaLinkedinIn size={14} />
                  Connect on LinkedIn
                </a>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-studio-secondary py-2.5 px-4 text-xs font-mono-tech"
                >
                  <FaGithub size={14} />
                  Explore GitHub
                </a>
                <a
                  href={SOCIAL_LINKS.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-studio-secondary py-2.5 px-4 text-xs font-mono-tech"
                >
                  <FiDownload size={14} />
                  Download Resume
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="editorial-panel p-6 sm:p-8 lg:p-10 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-[#202D43] pb-4 mb-2">
                  <span className="text-xs uppercase tracking-widest text-[#A6B0C3]">
                    Direct Message
                  </span>
                  <span className="text-xs text-[#35D5E8] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#35D5E8]" />
                    Response within 24h
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-wider text-[#A6B0C3] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Alex Mercer"
                      className="studio-input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-wider text-[#A6B0C3] mb-2"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="alex@company.com"
                      className="studio-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-wider text-[#A6B0C3] mb-2"
                  >
                    Project or Inquiry
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Share your idea, role, or collaboration details..."
                    className="studio-input resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-studio-primary flex-1"
                  >
                    {status === 'idle' && (
                      <>
                        <FiSend size={15} />
                        Contact Me
                      </>
                    )}
                    {status === 'sending' && <span>Sending...</span>}
                    {status === 'success' && (
                      <>
                        <FiCheck size={16} />
                        Message Ready / Sent
                      </>
                    )}
                    {status === 'error' && (
                      <>
                        <FiAlertCircle size={16} />
                        Unable to send — Try Email
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="btn-studio-secondary"
                  >
                    <FiMail size={15} />
                    Email Directly
                  </a>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
