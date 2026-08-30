import React from 'react'
import { Link } from 'react-router-dom'
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { Mail, MapPin, Phone } from 'lucide-react'
import { toTelHref, useContactInfo } from '../contexts/ContactInfoContext'

const solutions = [
  { to: '/system', label: 'Systems' },
  { to: '/service', label: 'Services' },
  { to: '/network', label: 'Network' },
  { to: '/security', label: 'Security' },
]

const quickLinks = [
  { to: '/knowledge', label: 'Knowledge' },
  { to: '/news', label: 'News' },
  { to: '/events', label: 'Events' },
  { to: '/about', label: 'About us' },
  { to: '/contactus', label: 'Contact us' },
]

const social = [
  { href: '#', label: 'Twitter', Icon: FaTwitter },
  { href: '#', label: 'Facebook', Icon: FaFacebookF },
  { href: '#', label: 'Instagram', Icon: FaInstagram },
  { href: '#', label: 'LinkedIn', Icon: FaLinkedinIn },
]

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="text-sm text-slate-600 dark:text-slate-400 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
    >
      {children}
    </Link>
  )
}

function Footer() {
  const { info } = useContactInfo()
  const telHref = toTelHref(info.phone)

  return (
    <footer className="relative overflow-hidden border-t border-slate-200/90 bg-white text-slate-600 dark:border-white/10 dark:bg-slate-950 dark:text-slate-400">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-16 left-1/4 h-28 w-40 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute -bottom-14 right-1/4 h-24 w-36 rounded-full bg-cyan-300/15 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <img
                src="/logo.png?v=7"
                alt="Bislator"
                className="h-12 w-auto object-contain dark:hidden"
              />
              <img
                src="/logo-dark.png?v=7"
                alt="Bislator"
                className="hidden h-12 w-auto object-contain dark:block"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Networks, systems, security, and services for growing teams.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {social.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl
                    border border-slate-200/90 text-slate-500
                    hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50
                    dark:border-white/10 dark:text-slate-400
                    dark:hover:border-blue-400/30 dark:hover:text-blue-300 dark:hover:bg-blue-500/15"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Solutions</h4>
            <ul className="mt-4 space-y-2.5">
              {solutions.map((item) => (
                <li key={item.to}>
                  <FooterLink to={item.to}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Quick links</h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <FooterLink to={item.to}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Contact</h4>
            <p className="mt-4 text-sm font-medium text-slate-800 dark:text-slate-200">
              {info.companyName}
            </p>
            <ul className="mt-4 space-y-3">
              {info.address && (
                <li className="flex items-start gap-3 text-sm">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-slate-400" />
                  <span className="whitespace-pre-line">{info.address}</span>
                </li>
              )}
              {info.email && (
                <li>
                  <a
                    href={`mailto:${info.email}`}
                    className="flex items-start gap-3 text-sm hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    <Mail size={16} className="mt-0.5 shrink-0 text-slate-400" />
                    <span>{info.email}</span>
                  </a>
                </li>
              )}
              {info.phone && (
                <li>
                  {telHref ? (
                    <a
                      href={telHref}
                      className="flex items-start gap-3 text-sm hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      <Phone size={16} className="mt-0.5 shrink-0 text-slate-400" />
                      <span>{info.phone}</span>
                    </a>
                  ) : (
                    <div className="flex items-start gap-3 text-sm">
                      <Phone size={16} className="mt-0.5 shrink-0 text-slate-400" />
                      <span>{info.phone}</span>
                    </div>
                  )}
                </li>
              )}
            </ul>
            <Link
              to="/contactus"
              className="group relative mt-6 inline-flex items-center overflow-hidden rounded-xl
                bg-slate-900 dark:bg-white px-5 py-2.5 text-sm font-bold
                text-white dark:text-slate-900
                shadow-[0_10px_28px_-8px_rgba(37,99,235,0.55)]
                transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-400 opacity-0
                group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative">Get in touch</span>
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-slate-200/90 dark:border-white/10 pt-6">
          <p className="text-xs sm:text-sm text-slate-500">
            © {new Date().getFullYear()} Bislator Co., Ltd. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500">
            <Link to="/about" className="hover:text-blue-600 dark:hover:text-blue-400">
              About
            </Link>
            <Link to="/contactus" className="hover:text-blue-600 dark:hover:text-blue-400">
              Contact
            </Link>
            <Link to="/position" className="hover:text-blue-600 dark:hover:text-blue-400">
              Careers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
