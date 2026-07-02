export type Tool = {
  slug: string
  title: string
  description: string
  category: string
  badge: string
  accent: string
  highValue: boolean
}

export const tools: Tool[] = [
  {
    slug: 'resume-analyzer',
    title: 'Resume Analyzer',
    description: 'Score role-fit, highlight weak sections, and suggest better phrasing for recruiter screens.',
    category: 'Career Growth',
    badge: 'Best Seller',
    accent: '#7c3aed',
    highValue: true,
  },
  {
    slug: 'cover-letter',
    title: 'Cover Letter Generator',
    description: 'Generate tailored cover letters based on a role title, company, and your experience summary.',
    category: 'Career Growth',
    badge: 'Fast Launch',
    accent: '#2563eb',
    highValue: true,
  },
  {
    slug: 'json-formatter',
    title: 'JSON Formatter',
    description: 'Clean, validate, and prettify JSON payloads instantly for API work and debugging.',
    category: 'Developer Tools',
    badge: 'Daily Use',
    accent: '#0891b2',
    highValue: true,
  },
  {
    slug: 'password-generator',
    title: 'Password Generator',
    description: 'Create strong, memorable, and policy-friendly passwords for modern product teams.',
    category: 'Security',
    badge: 'Popular',
    accent: '#059669',
    highValue: true,
  },
  {
    slug: 'qr-generator',
    title: 'QR Generator',
    description: 'Turn any link or text into an instantly shareable QR code for campaigns and onboarding.',
    category: 'Marketing',
    badge: 'Growth',
    accent: '#dc2626',
    highValue: true,
  },
  {
    slug: 'markdown-converter',
    title: 'Markdown Converter',
    description: 'Convert polished markdown into readable HTML previews for docs, blogs, and launch pages.',
    category: 'Content',
    badge: 'Creator Friendly',
    accent: '#ea580c',
    highValue: false,
  },
]

export const pillars = [
  'Free-tier first launch strategy',
  'Modular tool architecture for 100+ utilities',
  'Built-in SEO, analytics, and upgrade paths',
]

export type PricingTier = {
  name: string
  price: string
  description: string
  perks: string[]
  ctaLabel: string
  checkoutLink: string
  featured?: boolean
}

export const pricingTiers: PricingTier[] = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for validating demand and growing a user base.',
    perks: ['10 tool runs per day', 'Basic history', 'Community support'],
    ctaLabel: 'Start free',
    checkoutLink: '/dashboard',
  },
  {
    name: 'Pro',
    price: '$9/mo',
    description: 'For freelancers and power users who need unlimited output.',
    perks: ['Unlimited runs', 'Priority support', 'Advanced templates'],
    ctaLabel: 'Start Pro',
    checkoutLink: 'https://buy.stripe.com/test_4gw5lA1yW9nWfDc000',
    featured: true,
  },
  {
    name: 'API',
    price: '$29/mo',
    description: 'For teams building AI flows into dashboards and products.',
    perks: ['API access', 'Team workspaces', 'Usage analytics'],
    ctaLabel: 'Book API',
    checkoutLink: 'https://buy.stripe.com/test_dR61bmb7e6se9OA000',
  },
]

export const faqs = [
  {
    question: 'How do you keep the platform free to start?',
    answer: 'The first release uses open-source foundations, free hosting, and a simple local-first auth layer so you can validate demand without spending money.',
  },
  {
    question: 'Can more tools be added quickly?',
    answer: 'Yes. Each tool is a self-contained module, so adding a new utility is a matter of registering metadata and a small rendering component.',
  },
  {
    question: 'What happens when traffic grows?',
    answer: 'The architecture is designed to move from local storage to Supabase and serverless functions without major rewrites.',
  },
]

export const blogPosts = [
  {
    title: 'How to launch a free AI micro-SaaS in 7 days',
    slug: 'launch-free-ai-micro-saas',
    excerpt: 'A practical plan for validating a product with zero upfront spend, open-source tools, and a modular UI.',
  },
  {
    title: 'Why modular tool cards beat monolithic dashboards',
    slug: 'modular-tool-cards',
    excerpt: 'A simple architecture pattern that helps you scale from one tool to a portfolio of 100+',
  },
]

export const usageStats = [
  { label: 'Active tools', value: '6' },
  { label: 'SEO pages', value: '5' },
  { label: 'Free deployment paths', value: '3' },
]
