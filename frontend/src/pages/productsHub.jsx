import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Cloud,
  KeyRound,
  LayoutGrid,
  Monitor,
  Server,
  Shield,
} from 'lucide-react'
import axios from '../helper/axios'
import SEO from '../components/SEO'
import {
  groupProductsByCategory,
  normalizeCategoryList,
  sectionPath,
} from '../constants/productCategories'

const ICONS = {
  LayoutGrid,
  Cloud,
  Server,
  Monitor,
  KeyRound,
  Shield,
}

function ProductsHub() {
  const [groups, setGroups] = useState(() => groupProductsByCategory([]))

  useEffect(() => {
    let fetchGroups = async () => {
      try {
        let res = await axios.get('/api/publiccategory')
        let list = normalizeCategoryList(res.data)
        setGroups(groupProductsByCategory(list))
      } catch {
        setGroups(groupProductsByCategory([]))
      }
    }
    fetchGroups()
  }, [])

  return (
    <section className="min-h-screen bg-[#eef2f7] dark:bg-slate-950 py-16 sm:py-20 px-4 sm:px-6">
      <SEO
        title="Products - Bislator"
        description="Browse Bislator product categories — cloud, security, licensing, devices, and more."
      />

      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
          Catalog
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Products
        </h1>
        <p className="mt-2 max-w-xl text-sm sm:text-base text-slate-500 dark:text-slate-400">
          Choose a category to see the products we deliver.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {groups.map((group) => {
              const Icon = ICONS[group.icon] || LayoutGrid
              return (
                <Link
                  key={group.slug}
                  to={sectionPath(group.category)}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/10
                    bg-white dark:bg-slate-950 p-5
                    shadow-[0_18px_50px_-28px_rgba(15,23,42,0.35)]
                    transition-colors hover:border-blue-200 dark:hover:border-blue-400/30"
                >
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl" aria-hidden>
                    <div className="absolute -top-10 left-1/4 h-20 w-28 rounded-full bg-blue-400/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl
                    bg-blue-50 text-blue-600 ring-1 ring-blue-100
                    dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-400/20">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <h2 className="relative mt-4 text-lg font-bold text-slate-900 dark:text-white">
                    {group.short}
                  </h2>
                  <p className="relative mt-1.5 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                    {group.description}
                  </p>
                  <span className="relative mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
                    View all
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              )
            })}
          </div>
      </div>
    </section>
  )
}

export default ProductsHub
