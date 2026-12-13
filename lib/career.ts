// Single source of truth for the game homepage and the island pages.
// Every fact here comes from the CV (public/Arnau_Garriga_Torne_CV.pdf).
// The game, the skip views and the "read everything" page all render from this file.

export type WorldId = 'who' | 'career' | 'prosper'
export type MiniGameId = 'root-cause' | 'route-rush' | 'objection-handler' | 'demo-day'

/** A coin. The label stays general; the popup gives the specific fact. */
export type Win = {
  id: string
  /** Short, general label shown on the coin (a place, a stage, a thing built). */
  label: string
  /** What it shows about Arnau, shown above the popup title. */
  tag: string
  period: string
  /** The specific fact, in plain words. */
  detail: string
  /** Optional number with the context it needs to make sense. */
  stat?: { value: string; context: string }
}
export type Stat = { value: string; label: string; context: string }
export type Entry = { org: string; role: string; period: string; points: string[]; link?: { label: string; href: string } }
export type Question = { q: string; a: string }

export type World = {
  id: WorldId
  order: number
  short: string
  title: string
  period: string
  /** One line that sums the world up. Shown on the map and the level-complete card. */
  tagline: string
  /** The island at a glance: short titles with a few words each. Shown beside the level. */
  summary: { t: string; d: string; more: string; link?: { label: string; href: string } }[]
  /** What the visitor carries into the next worlds. Shown in the journal. */
  takeaway: string
  /** The headline fact revealed by the "?" block. */
  headline: { label: string; text: string }
  wins: Win[]
  /** Headline numbers for the worlds that matter most, each with its context. */
  stats?: Stat[]
  entries: Entry[]
  questions: Question[]
  /** Lines that only appear once the visitor has been to that other world, so context builds up. */
  callbacks: Partial<Record<WorldId, string>>
  miniGame: { id: MiniGameId; name: string; pitch: string }
  colors: { land: string; ground: string; grass: string; sky: [string, string] }
}

export const PROFILE = {
  name: 'Arnau Garriga Torné',
  role: 'Founding GTM & Growth Engineer at Prosper AI',
  location: 'Barcelona, Spain',
  email: 'arnaugarrigatorne@gmail.com',
  linkedin: 'https://www.linkedin.com/in/arnau-garriga-696991163',
  github: 'https://github.com/garrigarnau',
  cv: '/Arnau_Garriga_Torne_CV.pdf',
  thesis: '/Arnau_Garriga_Torne_Thesis.pdf',
  letter: '/Arnau_Garriga_Torne_Recommendation_Amstro.pdf',
  oneLiner: 'A builder who works with AI, and sells what he builds.',
  roles: 'Founding GTM & Growth Engineer · Data Engineer · Builder',
}

export const WORLDS: World[] = [
  {
    id: 'who',
    order: 1,
    short: 'Who I am',
    title: 'A builder who works with AI',
    period: 'Builder + AI',
    tagline: 'What I’m good at, what I like doing, and what I’ve built.',
    summary: [
      { t: 'Builder', d: 'Livea, AI for small companies, a route optimizer', more: 'Livea: AI ticketing on WhatsApp for property managers. For small companies: an HR chatbot on Teams, AI email triage and document extraction (70% less manual entry). A route optimizer for my first client.', link: { label: 'Recommendation letter from Amstro (PDF)', href: '/Arnau_Garriga_Torne_Recommendation_Amstro.pdf' } },
      { t: 'AI engineer', d: 'RAG systems, explainable ML (thesis 9.6/10)', more: 'RAG systems and production optimization for pharma at Aizon. Thesis: an explainable model that predicts pharma batch yield, beat XGBoost, graded 9.6/10.', link: { label: 'Read the thesis (PDF)', href: '/Arnau_Garriga_Torne_Thesis.pdf' } },
      { t: 'Technical seller', d: 'Demos, deals, security reviews', more: 'Demos for pharma at Aizon. At Prosper: technical lead on 49 deals, RFPs, security and HIPAA questionnaires.' },
      { t: 'Likes', d: 'Customers and code. Build fast, learn fast.', more: 'Sitting between customers and engineering: find the real problem, then ship something fast to solve it.' },
      { t: 'Speaks', d: 'Catalan, Spanish, English, some Portuguese', more: 'Catalan and Spanish (native), English (professional), Portuguese (A2).' },
    ],
    takeaway: 'A builder who works with AI and likes being between customers and code.',
    headline: { label: 'I build things with AI', text: 'And then I sell them' },
    stats: [
      { value: '3', label: 'Ventures', context: 'Freelance clients, AI consulting for SMEs, and Livea' },
    ],
    wins: [
      { id: 'builder', label: 'Builder', tag: 'What I’ve built', period: '2022 – 2026',
        detail: 'Livea, AI tools for small companies, a route optimizer.' },
      { id: 'ai', label: 'AI engineer', tag: 'Skill', period: '2025 – 2026',
        detail: 'RAG at Aizon and an explainable ML thesis.',
        stat: { value: '9.6/10', context: 'thesis grade' } },
      { id: 'seller', label: 'Technical seller', tag: 'Skill', period: '2025 – 2026',
        detail: 'The engineer in sales: demos, security reviews, deals.' },
      { id: 'likes', label: 'What I like', tag: 'How I work', period: 'Always',
        detail: 'Customers and code. Build fast, learn fast.' },
      { id: 'off', label: 'Off the clock', tag: 'Outside work', period: '2020 – 2024',
        detail: 'Basketball coach for 3 years. Speaks 4 languages.' },
    ],
    entries: [
      { org: 'Livea', role: 'AI ticketing system (side project)', period: '12/2025 – 01/2026',
        points: ['AI-powered ticketing for real estate managers with WhatsApp integration, automating customer service and property management.', 'Python, LangChain, WhatsApp API, AI agents, React, Nest.js, FastAPI.'] },
      { org: 'AI Consulting for SMEs', role: 'AI integration & consulting (freelance)', period: '02/2025 – 01/2026', link: { label: 'Recommendation letter from Amstro (PDF)', href: '/Arnau_Garriga_Torne_Recommendation_Amstro.pdf' },
        points: ['HR chatbot on Microsoft Teams (RAG), an email platform with AI-powered decisions, and a document extraction pipeline that cut manual entry by 70%.', 'Python, RAG, knowledge graphs, LLMs and SLMs in the Microsoft environment.'] },
      { org: 'Carns Romeu S.L. & Enna Women', role: 'Freelance projects', period: '11/2022 – 06/2023',
        points: ['Built and deployed a route optimization model for logistics (Python, Java, Google Cloud, Google Maps API).', 'Automated market data collection, aggregation and visualization with privacy compliance.'] },
    ],
    questions: [
      { q: 'How would you describe yourself?', a: 'A builder who works with AI, close to the customer.' },
      { q: 'What have you built on your own?', a: 'Livea, an AI ticketing system on WhatsApp, and AI tools for small companies.' },
      { q: 'Engineer or salesperson?', a: 'Both. I build the demo and I talk to the buyer.' },
    ],
    callbacks: {
      career: 'You’ve seen the steps. This is what they added up to.',
      prosper: 'Everything on this island is what I use at Prosper every day.',
    },
    miniGame: { id: 'route-rush', name: 'Route Rush', pitch: 'Plan a delivery van’s route by hand, then race the optimizer from my first freelance job.' },
    colors: { land: '#ef6c98', ground: '#8a3c5a', grass: '#ef6c98', sky: ['#ffc2d6', '#fff0f5'] },
  },
  {
    id: 'career',
    order: 2,
    short: 'Career',
    title: 'My career, step by step',
    period: '2022 → 2026',
    tagline: 'From a data engineering degree to Prosper AI.',
    summary: [
      { t: '2022 · UAB', d: 'B.S. Data Engineering', more: 'B.S. Data Engineering at Universitat Autònoma de Barcelona, 2022–2026: databases, cloud, big data, machine learning.' },
      { t: '2024 · Lawwwing', d: 'Data pipelines intern', more: 'Python and SQL pipelines for lead generation: web scraping, PDF parsing, scheduled jobs on VMs.' },
      { t: '2025–26 · Aizon AI', d: 'AI engineer + technical sales', more: 'Technical sales, demos and demo tools for pharma clients, plus AI for production optimization and RAG.' },
      { t: '2025–26 · Side projects', d: 'Livea, AI for small companies', more: 'Livea: AI ticketing on WhatsApp for property managers. For small companies: an HR chatbot on Teams, AI email triage and document extraction (70% less manual entry).', link: { label: 'Recommendation letter from Amstro (PDF)', href: '/Arnau_Garriga_Torne_Recommendation_Amstro.pdf' } },
      { t: '2026 · Thesis', d: 'Explainable ML, 9.6/10', more: 'Explainable ML for pharma root cause analysis, with Aizon: 15.6% less error than the baseline, beat XGBoost, about $5M a year in yield found.', link: { label: 'Read the thesis (PDF)', href: '/Arnau_Garriga_Torne_Thesis.pdf' } },
      { t: '2026 · Prosper AI', d: 'Founding GTM & Growth Engineer', more: 'Joined as Forward Deployed Engineer in July 2026, Founding GTM & Growth Engineer since September.' },
    ],
    takeaway: 'Data engineering first, then AI, then selling it: each step built on the last.',
    headline: { label: 'Thesis graded 9.6/10', text: 'Explainable ML, with Aizon AI' },
    stats: [
      { value: '9.6/10', label: 'Thesis grade', context: 'Bachelor’s thesis at UAB, done with Aizon AI' },
    ],
    wins: [
      { id: 'uab', label: 'UAB', tag: 'Step 1 · Degree', period: '2022 – 2026',
        detail: 'B.S. Data Engineering at UAB.' },
      { id: 'lawwwing', label: 'Lawwwing', tag: 'Step 2 · Internship', period: '2024',
        detail: 'Data pipelines that found sales leads.' },
      { id: 'aizon', label: 'Aizon AI', tag: 'Step 3 · AI + sales', period: '2025 – 2026',
        detail: 'AI engineer and technical sales for pharma.' },
      { id: 'side', label: 'Side projects', tag: 'Step 4 · Builder', period: '2025 – 2026',
        detail: 'Livea and AI tools for small companies.' },
      { id: 'thesis', label: 'Thesis', tag: 'Step 5 · Explainable ML', period: '2026',
        detail: 'Explainable ML for pharma yield, with Aizon.',
        stat: { value: '9.6/10', context: 'thesis grade' } },
    ],
    entries: [
      { org: 'Bachelor’s thesis, with Aizon AI · tutor Joan Piedrafita', role: 'Interpretable ML for Root Cause Analysis · 9.6/10', period: '06/2026', link: { label: 'Read the thesis (PDF)', href: '/Arnau_Garriga_Torne_Thesis.pdf' },
        points: ['Designed an Explainable Boosting Machine method for pharma manufacturing that cut prediction error 15.6% vs baseline and outperformed XGBoost.', 'Identified an estimated $5M/year in yield gains (up to $26.8M/year).'] },
      { org: 'Aizon AI', role: 'Technical Sales Engineer & AI Engineer', period: '01/2025 – 06/2026',
        points: ['Supported technical sales, product demos and demo-enabling tools for pharmaceutical clients.', 'AI-driven production optimization, automation tools and RAG systems.'] },
      { org: 'Lawwwing', role: 'Data Scientist & Product Automation intern', period: '09/2024 – 12/2024',
        points: ['Python and SQL systems for lead generation and market analysis: web scraping, PDF parsing, cron jobs on VMs.'] },
      { org: 'Livea', role: 'AI ticketing system (side project)', period: '12/2025 – 01/2026',
        points: ['AI-powered ticketing for real estate managers with WhatsApp integration, automating customer service and property management.'] },
      { org: 'AI Consulting for SMEs', role: 'AI integration & consulting (side project)', period: '02/2025 – 01/2026', link: { label: 'Recommendation letter from Amstro (PDF)', href: '/Arnau_Garriga_Torne_Recommendation_Amstro.pdf' },
        points: ['HR chatbot on Microsoft Teams (RAG), an email platform with AI-powered decisions, and a document extraction pipeline that cut manual entry by 70%.'] },
      { org: 'Universitat Autònoma de Barcelona', role: 'B.S. in Data Engineering', period: '09/2022 – 2026',
        points: ['Data engineering: relational and NoSQL databases, parallel programming, cloud computing, big data, data security.', 'Data science: statistics, machine learning, deep learning, optimization, signal and image processing.'] },
    ],
    questions: [
      { q: 'Why Data Engineering?', a: 'I like turning messy data into decisions.' },
      { q: 'What was your thesis about?', a: 'Why pharma batches lose yield, explained. Graded 9.6/10.' },
      { q: 'How did you get into sales?', a: 'At Aizon: I built the AI and demoed it to pharma clients.' },
    ],
    callbacks: {
      who: 'The AI engineer from Who I am comes from these steps: the degree, Lawwwing and Aizon.',
      prosper: 'Every step here led to Prosper. The last flag is the tunnel there.',
    },
    miniGame: { id: 'root-cause', name: 'Root Cause', pitch: 'A plant lost 8% of its yield. Guess the main driver, then see what my thesis model finds.' },
    colors: { land: '#3cc49a', ground: '#2f6b5c', grass: '#3cc49a', sky: ['#a8ecd8', '#e8fbf5'] },
  },
  {
    id: 'prosper',
    order: 3,
    short: 'Prosper AI',
    title: 'Prosper AI, now',
    period: 'Latest · 2026',
    tagline: 'Founding GTM & Growth Engineer at a voice AI company for healthcare.',
    summary: [
      { t: 'Role', d: 'Founding GTM & Growth Engineer, joined as FDE', more: 'Forward Deployed Engineer from July 2026, then founded the Sales Engineering function in September.' },
      { t: 'Built', d: 'Demo platform, 39 custom demos, EHR integrations', more: 'The demo platform 12+ AEs use (voice agents for each specialty and EHR), 39 custom demos, and production EHR integrations: athenaOne, ModMed, eClinicalWorks, gGastro.' },
      { t: 'Results', d: '1,000+ demos · 49 deals · $15.1M supported', more: '1,000+ live demos, and 49 deals worth $15.1M supported as the technical lead.' },
      { t: 'In deals', d: 'RFPs, security, HIPAA', more: 'Technical point of contact: RFPs, security questionnaires, integrations, data handling and HIPAA. Recurring buyer needs became product features.' },
    ],
    takeaway: 'Today: the engineer, builder and seller in one role, with numbers to show for it.',
    headline: { label: '$15.1M in deals supported', text: '49 deals as the technical lead' },
    stats: [
      { value: '1,000+', label: 'Live demos', context: 'Run by 12+ Account Executives on the platform he built' },
      { value: '49', label: 'Deals supported', context: 'As the technical point of contact' },
      { value: '$15.1M', label: 'Deal value supported', context: 'Across the 49 deals' },
    ],
    wins: [
      { id: 'fde', label: 'Joined as FDE', tag: 'The journey', period: '07/2026',
        detail: 'Joined Prosper AI, voice AI for healthcare.' },
      { id: 'founded', label: 'Founding GTM', tag: 'The journey', period: '09/2026',
        detail: 'Founded Sales Engineering two months later, now Founding GTM & Growth Engineer.' },
      { id: 'platform', label: 'Demo platform', tag: 'What I built', period: '2026',
        detail: 'The demo platform the whole sales team uses.',
        stat: { value: '1,000+', context: 'live demos by 12+ Account Executives' } },
      { id: 'custom', label: 'Custom demos', tag: 'What I built', period: '2026',
        detail: 'Demos of what buyers need, before the product has it.',
        stat: { value: '39', context: 'custom demos built for buyers' } },
      { id: 'ehr', label: 'EHR integrations', tag: 'What I built', period: '2026',
        detail: 'Production code for athenaOne, ModMed, eClinicalWorks.' },
      { id: 'deals', label: 'In the deal', tag: 'Technical sales', period: '2026',
        detail: 'Technical lead in deals: RFPs, security, HIPAA.',
        stat: { value: '$15.1M', context: 'in deals supported (49 deals)' } },
    ],
    entries: [
      { org: 'Prosper AI · AI voice agents for healthcare', role: 'Founding GTM & Growth Engineer', period: '09/2026 – present',
        points: [
          'Built and owns the demo platform where 12+ Account Executives have run 1,000+ live demos: voice agents for each specialty and EHR, across the whole patient journey.',
          'Founded the Sales Engineering function: built the voice agents and turned each new product into a demo flow.',
          'Supported 49 deals worth $15.1M. Built 39 custom demos for needs the product did not yet cover.',
          'Technical point of contact in deals: RFPs, security and technical questionnaires, integrations, data handling and HIPAA.',
          'Production code for EHR integrations (athenaOne, ModMed, eClinicalWorks, gGastro), so the demo matches what a client gets after signing.',
          'Turned recurring prospect needs into fully productized capabilities that opened new sales paths.',
        ] },
      { org: 'Prosper AI', role: 'Forward Deployed Engineer', period: '07/2026 – 09/2026',
        points: ['Joined as a Forward Deployed Engineer before founding the Sales Engineering function.'] },
    ],
    questions: [
      { q: 'What do you do at Prosper?', a: 'Founding GTM & Growth Engineer: I build the demos and lead the technical side of deals.' },
      { q: 'What is your best result?', a: '$15.1M in deals supported and 39 custom demos.' },
      { q: 'Do you still write code?', a: 'Yes, EHR integrations in production.' },
    ],
    callbacks: {
      who: 'The builder from Who I am is behind the 39 custom demos: if the product can’t do it yet, I build a demo that does.',
      career: 'The engineering from my career is how I write the EHR integrations myself.',
    },
    miniGame: { id: 'demo-day', name: 'Demo Day', pitch: 'A buyer joins in 30 seconds. Answer three discovery questions and watch the demo build itself.' },
    colors: { land: '#ffcf4a', ground: '#2c3550', grass: '#2a49d6', sky: ['#ffe58a', '#fffbe6'] },
  },
]

export const WORLD_ORDER: WorldId[] = WORLDS.map((w) => w.id)

export function getWorld(id: string): World | undefined {
  return WORLDS.find((w) => w.id === id)
}

export function nextWorld(id: WorldId): World | undefined {
  const i = WORLD_ORDER.indexOf(id)
  return i >= 0 ? WORLDS[i + 1] : undefined
}

/** The other islands, reached through the tunnels at the end of a level. */
export function otherWorlds(id: WorldId): World[] {
  return WORLDS.filter((w) => w.id !== id)
}

/** "Start with" buttons on the map. */
export const QUICK_PICKS: { label: string; world: WorldId }[] = [
  { label: 'Who I am', world: 'who' },
  { label: 'My career', world: 'career' },
  { label: 'Latest job', world: 'prosper' },
]
