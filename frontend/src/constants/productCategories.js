export const PRODUCT_CATEGORIES = [
  'Microsoft / Productivity Section',
  'Cloud Section',
  'System & Network',
  'Devices / Endpoint',
  'License & Subscription',
  'Security / Firewall',
]

export const PRODUCT_CATEGORY_META = {
  'Microsoft / Productivity Section':
    'Microsoft productivity suites, collaboration tools, and workplace platforms.',
  'Cloud Section':
    'Public and hybrid cloud platforms for scalable infrastructure and apps.',
  'System & Network':
    'Servers, networking gear, and core IT infrastructure products.',
  'Devices / Endpoint':
    'Endpoints, workstations, and device management solutions.',
  'License & Subscription':
    'Software licenses, subscriptions, and compliance-ready entitlements.',
  'Security / Firewall':
    'Firewalls, endpoint security, and protection for modern networks.',
}

export const PRODUCT_SECTION_UI = {
  'Microsoft / Productivity Section': {
    slug: 'microsoft-productivity',
    short: 'Microsoft / Productivity Section',
    icon: 'LayoutGrid',
  },
  'Cloud Section': {
    slug: 'cloud',
    short: 'Cloud Section',
    icon: 'Cloud',
  },
  'System & Network': {
    slug: 'system-network',
    short: 'System & Network',
    icon: 'Server',
  },
  'Devices / Endpoint': {
    slug: 'devices',
    short: 'Devices / Endpoint',
    icon: 'Monitor',
  },
  'License & Subscription': {
    slug: 'licensing',
    short: 'License & Subscription',
    icon: 'KeyRound',
  },
  'Security / Firewall': {
    slug: 'security',
    short: 'Security / Firewall',
    icon: 'Shield',
  },
}

export const CATEGORY_ALIASES = {
  Productivity: 'Microsoft / Productivity Section',
  Cloud: 'Cloud Section',
  Devices: 'Devices / Endpoint',
  Licensing: 'License & Subscription',
  Security: 'Security / Firewall',
}

export function canonicalCategory(value) {
  if (!value) return ''
  if (PRODUCT_CATEGORIES.includes(value)) return value
  return CATEGORY_ALIASES[value] || value
}

export function sectionSlug(category) {
  return PRODUCT_SECTION_UI[canonicalCategory(category)]?.slug || ''
}

export function sectionPath(category) {
  const slug = sectionSlug(category)
  return slug ? `/products/${slug}` : '/products'
}

export function getSectionBySlug(slug) {
  const category = PRODUCT_CATEGORIES.find(
    (name) => PRODUCT_SECTION_UI[name]?.slug === slug
  )
  if (!category) return null
  const ui = PRODUCT_SECTION_UI[category]
  return {
    category,
    slug: ui.slug,
    short: ui.short,
    icon: ui.icon,
    description: PRODUCT_CATEGORY_META[category] || '',
  }
}

export function normalizeCategoryList(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  return []
}

export function groupProductsByCategory(products = []) {
  return PRODUCT_CATEGORIES.map((category) => {
    const ui = PRODUCT_SECTION_UI[category] || {}
    return {
      category,
      slug: ui.slug || '',
      short: ui.short || category,
      icon: ui.icon || 'LayoutGrid',
      description: PRODUCT_CATEGORY_META[category] || '',
      items: products
        .filter((p) => canonicalCategory(p.category) === category)
        .slice()
        .sort((a, b) =>
          String(a.title || '').localeCompare(String(b.title || ''), undefined, {
            sensitivity: 'base',
          })
        ),
    }
  })
}
