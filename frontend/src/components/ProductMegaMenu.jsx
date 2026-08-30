import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Cloud,
  KeyRound,
  LayoutGrid,
  Monitor,
  Server,
  Shield,
} from 'lucide-react'
import { sectionPath, groupProductsByCategory } from '../constants/productCategories'

const ICONS = {
  LayoutGrid,
  Cloud,
  Server,
  Monitor,
  KeyRound,
  Shield,
}

const PREVIEW_ALL = 8
const PREVIEW_ONE = 12

export default function ProductMegaMenu({ groups = [], onNavigate, onMouseEnter, onMouseLeave }) {
  const [tab, setTab] = useState('all')
  const resolved = groups.length ? groups : groupProductsByCategory([])
  const visible = tab === 'all' ? resolved : resolved.filter((g) => g.slug === tab)
  const previewCount = tab === 'all' ? PREVIEW_ALL : PREVIEW_ONE

  return (
    <div
      className="absolute left-0 right-0 top-full z-[60] pt-3"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div
        className="overflow-hidden rounded-[1.75rem]
          border border-slate-200/90 bg-white
          shadow-[0_28px_70px_-20px_rgba(15,23,42,0.45)]
          dark:border-white/10 dark:bg-slate-950"
      >
        <div className="flex items-end gap-1 overflow-x-auto px-5 sm:px-6 pt-3 border-b border-slate-100 dark:border-white/10">
          <TabButton active={tab === 'all'} onClick={() => setTab('all')}>
            <LayoutGrid size={14} strokeWidth={2} />
            All Products
          </TabButton>
          {resolved.map((group) => (
            <TabButton
              key={group.slug}
              active={tab === group.slug}
              onClick={() => setTab(group.slug)}
            >
              {group.short}
            </TabButton>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((group, idx) => {
            const Icon = ICONS[group.icon] || LayoutGrid
            const preview = (group.items || []).slice(0, previewCount)
            const toSection = sectionPath(group.category)

            return (
              <article
                key={group.category}
                className={`relative px-6 sm:px-7 py-6 min-h-[220px] border-slate-100 dark:border-white/10
                  ${idx > 0 ? 'border-t' : ''}
                  ${idx % 2 === 1 ? 'sm:border-l' : ''}
                  ${idx >= 2 ? 'sm:border-t' : ''}
                  xl:border-l xl:border-t
                  ${idx % 3 === 0 ? 'xl:border-l-0' : ''}
                  ${idx < 3 ? 'xl:border-t-0' : ''}
                  ${idx < 2 ? 'sm:border-t-0' : ''}`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <Link
                    to={toSection}
                    onClick={onNavigate}
                    className="pt-1 text-[17px] font-bold leading-snug text-blue-600 dark:text-blue-400
                      hover:text-blue-700 dark:hover:text-blue-300"
                  >
                    {group.short || group.category}
                  </Link>
                  <span
                    className="inline-flex h-[4.25rem] w-[4.25rem] shrink-0 items-center justify-center rounded-full
                      bg-[#e8f1fb] text-blue-500
                      dark:bg-blue-500/15 dark:text-blue-300"
                    aria-hidden
                  >
                    <Icon size={30} strokeWidth={1.5} />
                  </span>
                </div>

                {preview.length ? (
                  <ul className="space-y-1.5 pr-16">
                    {preview.map((item) => (
                      <li key={item._id}>
                        <Link
                          to={`/product?category=${item._id}`}
                          onClick={onNavigate}
                          className="flex items-start gap-2 text-[13px] text-slate-600 dark:text-slate-400
                            hover:text-blue-600 dark:hover:text-blue-300"
                        >
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                          <span className="truncate">{item.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="pr-16 text-[13px] text-slate-400 dark:text-slate-500">
                    Coming soon
                  </p>
                )}

                <Link
                  to={toSection}
                  onClick={onNavigate}
                  className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium
                    text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                >
                  View all
                  <ArrowRight size={14} />
                </Link>
              </article>
            )
          })}
        </div>

        <div className="px-4 sm:px-5 pb-4">
          <div
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3
              rounded-2xl bg-slate-50 dark:bg-white/[0.04] px-5 py-4"
          >
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-white">
                Looking for the right solution?
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Our team is here to help you find the best products for your business.
              </p>
            </div>
            <Link
              to="/contactus"
              onClick={onNavigate}
              className="inline-flex shrink-0 items-center justify-center rounded-full
                bg-blue-600 px-5 py-2 text-sm font-semibold text-white
                shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)]
                hover:bg-blue-700 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex items-center gap-1.5 whitespace-nowrap px-3 pb-3 pt-1 text-[13px] font-medium
        transition-colors
        ${
          active
            ? 'text-blue-600 dark:text-blue-400'
            : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
        }`}
    >
      {children}
      {active ? (
        <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-blue-600 dark:bg-blue-400" />
      ) : null}
    </button>
  )
}
