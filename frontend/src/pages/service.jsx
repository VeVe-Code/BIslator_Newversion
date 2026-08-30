import axios from '../helper/axios'
import React, { useEffect, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link, useSearchParams } from 'react-router-dom'
import SEO from '../components/SEO'
import ListPagination from '../components/ListPagination'
import assetUrl from '../helper/assetUrl'
import { normalizeLinks } from '../helper/paginationLinks'
import { catalogDateValue, formatCatalogDate } from '../helper/displayDate.js'

function Service() {
  let [data, setData] = useState([])
  let [search, setSearch] = useState('')
  let [loading, setLoading] = useState(false)
  let [links, setLinks] = useState(null)

  const [searchParams] = useSearchParams()
  const category = searchParams.get('category')
  const page = Number(searchParams.get('page')) || 1

  useEffect(() => {
    let fetchData = async () => {
      try {
        setLoading(true)
        let res = await axios.get('/api/publicservice', {
          params: {
            title: search,
            category: category,
            page,
          },
        })
        setData(res.data.data || [])
        setLinks(normalizeLinks(res.data.links || res.data.Links))
      } catch (err) {
        console.log('API ERROR:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [search, category, page])

  return (
    <section className="min-h-screen relative overflow-hidden bg-[#eef2f7] dark:bg-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#e4ecf6_0%,_#eef2f7_45%,_#e8eef5_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#0f172a_0%,_#020617_45%,_#020617_100%)]" />
      <div className="relative z-10 py-14 sm:py-16 px-4 sm:px-6 md:px-10 lg:px-24">
        <SEO title="Services - Bislator" description="Solutions and services from Bislator" />

        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10 md:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
                Offerings
              </p>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                Services
              </h1>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-md">
                Solutions tailored to your infrastructure and growth.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="w-full sm:w-72"
            >
              <label className="flex items-center gap-2 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-slate-950 px-3.5 py-2.5 shadow-[0_8px_20px_-12px_rgba(15,23,42,0.35)] focus-within:border-blue-400 dark:focus-within:border-blue-400">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search services..."
                  className="w-full outline-none bg-transparent text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
                />
              </label>
            </motion.div>
          </div>

          {loading && (
            <div className="flex justify-center py-24">
              <div className="w-9 h-9 border-[3px] border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {!loading && data.length === 0 && (
            <p className="text-center text-slate-400 dark:text-slate-500 py-24 text-sm">
              No services found
            </p>
          )}

          {!loading && Array.isArray(data) && data.length > 0 && (
            <div className="space-y-3 md:space-y-5">
              {data.map((d, index) => (
                <motion.div
                  key={d._id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                >
                  <Link
                    to={`/service/${d._id}`}
                    className="group flex gap-3.5 sm:gap-5 md:gap-7 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-slate-950 p-3 sm:p-4 md:p-5 shadow-[0_18px_50px_-28px_rgba(15,23,42,0.35)] transition-colors hover:border-blue-200 dark:hover:border-blue-400/30"
                  >
                    <div className="shrink-0 w-40 h-40 sm:w-56 sm:h-52 md:w-72 md:h-60 overflow-hidden rounded-xl md:rounded-2xl bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-200/80 dark:ring-slate-700">
                      <img
                        src={assetUrl(d.photo)}
                        alt={d.name || 'service'}
                        className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="min-w-0 flex-1 flex flex-col justify-center py-0.5 md:py-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h2 className="text-[15px] sm:text-lg md:text-2xl font-semibold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                            {d.name}
                          </h2>
                          {d.category?.title && (
                            <p className="mt-1 text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400">
                              {d.category.title}
                            </p>
                          )}
                        </div>
                        {catalogDateValue(d) && (
                          <time className="shrink-0 text-[11px] sm:text-xs md:text-sm text-slate-400 dark:text-slate-500 tabular-nums pt-1">
                            {formatCatalogDate(d)}
                          </time>
                        )}
                      </div>

                      <div className="mt-2 md:mt-3 space-y-1.5">
                        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                          {d.description}
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm md:text-base font-medium text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                          Detail
                          <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          <ListPagination
            links={links}
            page={page}
            query={category ? { category } : {}}
          />
        </div>
      </div>
    </section>
  )
}

export default Service
