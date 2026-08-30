import React, { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import axios from "../helper/axios";
import assetUrl from "../helper/assetUrl";
import { catalogDateValue, formatCatalogDate } from "../helper/displayDate.js";

export default function UpcomingEvents() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/publicevents`);
        setData(res.data.data || []);
      } catch (err) {
        console.log("API ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#eef2f7] dark:bg-slate-950 px-6 sm:px-12 lg:px-28 xl:px-40 py-16 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0
          bg-[radial-gradient(ellipse_at_80%_0%,rgba(37,99,235,0.08),transparent_45%)]
          dark:bg-[radial-gradient(ellipse_at_80%_0%,rgba(37,99,235,0.16),transparent_45%)]"
      />

      <div className="relative max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div className="max-w-xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
              On the calendar
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Events
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-500 dark:text-slate-400">
              Meetups, demos, and technology trend updates.
            </p>
          </div>

          {!loading && data.length > 0 && (
            <Link
              to="/events"
              className="group inline-flex items-center gap-2 self-start sm:self-auto
                text-sm font-semibold text-slate-700 dark:text-slate-200
                hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              View all events
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full
                bg-slate-900 text-white dark:bg-white dark:text-slate-900
                transition-transform group-hover:translate-x-0.5">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          )}
        </motion.div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="h-36 rounded-2xl bg-slate-100 dark:bg-slate-900/80 animate-pulse
                  border border-slate-200/80 dark:border-white/5"
              />
            ))}
          </div>
        )}

        {!loading && data.length === 0 && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-10 sm:px-8">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              New events will appear here
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-lg">
              Demos, workshops, and sessions will be listed as soon as dates are confirmed.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-white px-4 py-2.5 text-sm font-semibold text-white dark:text-slate-900 hover:opacity-90"
              >
                Open events
                <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/knowledge"
                className="inline-flex items-center rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 dark:text-slate-300 dark:ring-slate-700 dark:hover:bg-slate-800"
              >
                Read knowledge instead
              </Link>
            </div>
          </div>
        )}

        {!loading && data.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {data.slice(0, 4).map((item, index) => (
              <Link
                key={item._id || item.id}
                to={`/events/${item._id}`}
                className="group block h-full"
              >
                <motion.article
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                    delay: index * 0.08,
                  }}
                  className="relative h-full overflow-hidden rounded-2xl p-4 sm:p-5
                    flex gap-4
                    bg-white dark:bg-slate-950
                    border border-slate-200/90 dark:border-white/10
                    shadow-[0_18px_50px_-28px_rgba(15,23,42,0.35)]
                    transition-colors hover:border-blue-200 dark:hover:border-blue-400/30"
                >
                  <div className="relative shrink-0 overflow-hidden rounded-xl
                    w-28 h-24 sm:w-32 sm:h-28
                    ring-1 ring-black/5 dark:ring-white/10">
                    <img
                      src={assetUrl(item.photo)}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500
                        group-hover:scale-105"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white leading-snug
                        line-clamp-2 group-hover:text-blue-700 dark:group-hover:text-blue-300
                        transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                        <CalendarDays size={13} />
                        {formatCatalogDate(item)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-medium
                        text-slate-600 dark:text-slate-300
                        group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        Read more
                        <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
