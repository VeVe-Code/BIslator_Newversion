const PRODUCT_CATEGORIES = [
  'Microsoft / Productivity Section',
  'Cloud Section',
  'System & Network',
  'Devices / Endpoint',
  'License & Subscription',
  'Security / Firewall',
]

const PRODUCT_CATEGORY_META = {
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

const CATEGORY_RENAME_MAP = {
  Productivity: 'Microsoft / Productivity Section',
  Cloud: 'Cloud Section',
  Devices: 'Devices / Endpoint',
  Licensing: 'License & Subscription',
  Security: 'Security / Firewall',
}

function canonicalCategory(value) {
  if (!value) return ''
  if (PRODUCT_CATEGORIES.includes(value)) return value
  return CATEGORY_RENAME_MAP[value] || value
}

function categoryQueryValues(value) {
  const canon = canonicalCategory(value)
  const aliases = Object.entries(CATEGORY_RENAME_MAP)
    .filter(([, to]) => to === canon)
    .map(([from]) => from)
  return [canon, ...aliases]
}

function isValidProductCategory(value) {
  return PRODUCT_CATEGORIES.includes(value) || Boolean(CATEGORY_RENAME_MAP[value])
}

function groupProductsByCategory(products = []) {
  return PRODUCT_CATEGORIES.map((category) => ({
    category,
    description: PRODUCT_CATEGORY_META[category] || '',
    items: products
      .filter((p) => canonicalCategory(p.category) === category)
      .slice()
      .sort((a, b) =>
        String(a.title || '').localeCompare(String(b.title || ''), undefined, {
          sensitivity: 'base',
        })
      ),
  }))
}

module.exports = {
  PRODUCT_CATEGORIES,
  PRODUCT_CATEGORY_META,
  CATEGORY_RENAME_MAP,
  canonicalCategory,
  categoryQueryValues,
  isValidProductCategory,
  groupProductsByCategory,
}
