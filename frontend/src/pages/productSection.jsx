import React, { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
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
  getSectionBySlug,
  normalizeCategoryList,
  PRODUCT_CATEGORIES,
  PRODUCT_SECTION_UI,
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

function ProductSection() {
  const { slug } = useParams()
  const section = getSectionBySlug(slug)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!section) return
    let fetchItems = async () => {
      try {
        setLoading(true)
        let res = await axios.get('/api/publiccategory', {
          params: { category: section.category },
        })
        let list = normalizeCategoryList(res.data)
        if (!list.length && Array.isArray(res.data?.groups)) {
          let group = res.data.groups.find((g) => g.category === section.category)
          list = group?.items || []
        }
        setItems(list)
      } catch {
        setItems([])
      } finally {
        setLoading(false)
      }
    }
    fetchItems()
  }, [section?.category])

  if (!section) {
    return <Navigate to="/products" replace />
  }

  const Icon = ICONS[section.icon] || LayoutGrid

  return (
    <section className="min-h-screen bg-[#eef2f7] dark:bg-slate-950 py-16 sm:py-20 px-4 sm:px-6">
      <SEO
        title={`${section.short} - Products - Bislator`}
        description={section.description}
      />

      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
          Products
        </p>
        <div className="flex items-start gap-3 mb-3">
          <span className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl
            bg-blue-50 text-blue-600 ring-1 ring-blue-100
            dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-400/20">
            <Icon size={22} strokeWidth={1.75} />
          </span>
          <div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {section.short}
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-500 dark:text-slate-400">
              {section.description}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-24">
            <div className="w-9 h-9 border-[3px] border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200/90 dark:border-white/10
            bg-white dark:bg-slate-950 px-6 py-12
            shadow-[0_18px_50px_-28px_rgba(15,23,42,0.35)]">
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              Products for this category are being prepared
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Check back soon, or browse another category.
            </p>
            <Link
              to="/products"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400"
            >
              All product categories
              <ArrowUpRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <Link
                key={item._id}
                to={`/product?category=${item._id}`}
                className="rounded-2xl border border-slate-200/90 dark:border-white/10
                  bg-white dark:bg-slate-950 p-5
                  shadow-[0_18px_50px_-28px_rgba(15,23,42,0.35)]
                  transition-colors hover:border-blue-200 dark:hover:border-blue-400/30"
              >
                <h2 className="font-semibold text-slate-900 dark:text-white">{item.title}</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  View catalog items in this product.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
                  View products
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-wrap gap-2">
          {PRODUCT_CATEGORIES.map((name) => {
            const ui = PRODUCT_SECTION_UI[name]
            const active = ui.slug === slug
            return (
              <Link
                key={ui.slug}
                to={sectionPath(name)}
                className={`rounded-xl px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200/90 hover:text-blue-600 dark:bg-slate-950 dark:text-slate-300 dark:ring-white/10'
                }`}
              >
                {ui.short}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProductSection
