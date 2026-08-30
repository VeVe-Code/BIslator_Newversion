import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'

const ease = [0.22, 1, 0.36, 1]

const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
}

const services = [
  {
    num: '01',
    title: 'Cloud Man-Day Support',
    desc: 'Infrastructure setup, migration, troubleshooting, architecture, monitoring, and performance optimization.',
  },
  {
    num: '02',
    title: 'Software Development',
    desc: 'Custom applications and enterprise software built for productivity and scale.',
  },
  {
    num: '03',
    title: 'Cloud Migration',
    desc: 'Move on-premise systems to AWS, Azure, GCP, or Huawei Cloud with minimal disruption.',
  },
  {
    num: '04',
    title: 'DevOps & Automation',
    desc: 'CI/CD, automated deployment, and reliability engineering across modern toolchains.',
  },
  {
    num: '05',
    title: 'Database Services',
    desc: 'Migration, backup management, and performance tuning for critical data platforms.',
  },
  {
    num: '06',
    title: 'Licensing & Hardware',
    desc: 'Authorized reseller support for enterprise IT solutions and software licensing.',
  },
]

const strengths = [
  { title: 'Rapid response', text: 'Fast, efficient support tailored to each engagement.' },
  { title: 'Specialist talent', text: 'Hands-on experience across enterprise environments.' },
  { title: 'Flexible delivery', text: 'Scalable packages for teams of any size.' },
  { title: 'Long-term care', text: 'Dedicated partnership focused on client success.' },
  { title: 'Security first', text: 'Governance and compliance built into delivery.' },
  { title: 'Always improving', text: 'Agile and DevOps culture of continuous innovation.' },
]

const clouds = ['AWS', 'Azure', 'GCP', 'Huawei Cloud']

const facts = [
  { label: 'Founded', value: '2016' },
  { label: 'Based in', value: 'Bangkok' },
  { label: 'Focus', value: 'Cloud & IT' },
  { label: 'Model', value: 'End-to-end' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-[#eef2f7] text-slate-900 dark:bg-slate-950 dark:text-white">
      <SEO
        title="About Us - Bislator"
        description="Bislator Co., Ltd. — Bangkok-based IT services and cloud solutions since 2016."
      />

      {/* Full-bleed photo hero */}
      <section className="relative min-h-[56vh] sm:min-h-[62vh] flex items-end text-white">
        <img
          src="/about1.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 pt-28">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="text-sm font-medium text-blue-200 mb-3"
          >
            About the company
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease }}
            className="font-semibold tracking-tight text-5xl sm:text-6xl lg:text-7xl max-w-2xl"
          >
            Bislator
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease }}
            className="mt-4 max-w-xl text-base sm:text-lg text-slate-200 leading-relaxed"
          >
            Reliable IT services and cloud solutions for organizations accelerating digital transformation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              to="/contactus"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 text-white px-5 py-2.5 text-sm font-semibold hover:bg-blue-700 transition"
            >
              Talk to us
              <ArrowRight size={16} />
            </Link>
            <a
              href="#story"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Read our story
            </a>
          </motion.div>
        </div>
      </section>

      {/* Facts strip */}
      <section className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {facts.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4, ease }}
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">{f.label}</p>
              <p className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">{f.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section id="story" className="scroll-mt-24 px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-start">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">
              Our story
            </p>
            <h2 className="font-semibold tracking-tight text-3xl sm:text-5xl tracking-tight mb-6 text-slate-900 dark:text-white">
              From Bangkok to enterprise-ready delivery
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400 text-[15px] sm:text-base leading-relaxed">
              <p>
                Founded on February 29, 2016, Bislator Co., Ltd. is a Bangkok-based technology company
                providing professional IT services and cloud solutions that help organizations
                accelerate digital transformation.
              </p>
              <p>
                With skilled engineers and developers, we deliver end-to-end work across software
                development, cloud infrastructure, DevOps automation, and IT outsourcing — with
                agility, flexibility, and continuous innovation.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease }}
            className="relative"
          >
            <img
              src="/about2.png"
              alt="Bislator"
              className="w-full rounded-xl object-cover aspect-[5/6] sm:aspect-[4/5] border border-slate-200 dark:border-slate-800"
            />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-sm text-slate-200">Bislator Co., Ltd. · Bangkok, Thailand</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Business target */}
      <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-20 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <motion.div
          className="max-w-3xl mx-auto"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">
            Purpose
          </p>
          <h2 className="font-semibold tracking-tight text-3xl sm:text-4xl mb-5 text-slate-900 dark:text-white">Business target</h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
            Deliver reliable, innovative IT solutions that improve efficiency, security, and digital
            performance — through high-quality system integration across hardware, software,
            networking, and security.
          </p>
        </motion.div>
      </section>

      {/* Services — numbered list */}
      <section className="px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-12 max-w-xl"
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">
              Capabilities
            </p>
            <h2 className="font-semibold tracking-tight text-3xl sm:text-5xl text-slate-900 dark:text-white">
              What we deliver
            </h2>
          </motion.div>

          <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {services.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.04, duration: 0.45, ease }}
                className="group grid grid-cols-[auto_1fr] sm:grid-cols-[4.5rem_1fr_1.4fr] gap-4 sm:gap-8 py-7 sm:py-8 items-start"
              >
                <span className="text-sm font-medium text-blue-700 dark:text-blue-400 tabular-nums pt-1">
                  {s.num}
                </span>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                  {s.title}
                </h3>
                <p className="col-span-2 sm:col-span-1 text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cloud + vision split */}
      <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">
              Platforms
            </p>
            <h2 className="font-semibold tracking-tight text-2xl sm:text-3xl mb-4 text-slate-900 dark:text-white">
              Cloud expertise
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
              Experience across AWS, Microsoft Azure, Google Cloud, and Huawei Cloud — with
              certifications including AWS Solutions Architect, Azure Administrator Associate, and
              Google Cloud Engineer.
            </p>
            <div className="flex flex-wrap gap-2">
              {clouds.map((c) => (
                <span
                  key={c}
                  className="rounded-md border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800"
                >
                  {c}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="md:border-l md:border-slate-200 dark:md:border-slate-800 md:pl-16"
          >
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">
              Vision
            </p>
            <h2 className="font-semibold tracking-tight text-2xl sm:text-3xl mb-4 text-slate-900 dark:text-white">
              Where we’re headed
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              Empower businesses with reliable, scalable, and secure cloud technology — driving
              innovation and operational excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Strengths */}
      <section className="px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-12"
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">
              Why Bislator
            </p>
            <h2 className="font-semibold tracking-tight text-3xl sm:text-5xl text-slate-900 dark:text-white">Key strengths</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {strengths.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4, ease }}
              >
                <div className="mb-3 h-px w-8 bg-blue-500" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <motion.div
          className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
        >
          <div>
            <h2 className="font-semibold tracking-tight text-3xl sm:text-5xl tracking-tight max-w-md text-slate-900 dark:text-white">
              Let’s build your next system together.
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-md text-sm sm:text-base">
              Share your infrastructure or software goals — we’ll respond with a clear next step.
            </p>
          </div>
          <Link
            to="/contactus"
            className="inline-flex items-center gap-2 self-start rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 text-sm font-semibold transition"
          >
            Contact Bislator
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </div>
  )
}
