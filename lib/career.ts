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
export type Entry = { org: string; role: string; period: string; points: string[] }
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
  summary: { t: string; d: string }[]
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
  role: 'Founding Sales Engineer at Prosper AI',
  location: 'Barcelona, Spain',
  email: 'arnaugarrigatorne@gmail.com',
  linkedin: 'https://www.linkedin.com/in/arnau-garriga-696991163',
  github: 'https://github.com/garrigarnau',
  cv: '/Arnau_Garriga_Torne_CV.pdf',
  oneLiner: 'A builder who works with AI, and sells what he builds.',
  roles: 'Founding Sales Engineer · Data Engineer · Builder',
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
      { t: 'Builder', d: 'Livea, AI for small companies, a route optimizer' },
      { t: 'AI engineer', d: 'RAG systems, explainable ML (thesis 9.6/10)' },
      { t: 'Technical seller', d: 'Demos, deals, security reviews' },
      { t: 'Likes', d: 'Customers and code. Build fast, learn fast.' },
      { t: 'Speaks', d: 'Catalan, Spanish, English, some Portuguese' },
    ],
    takeaway: 'A builder who works with AI and likes being between customers and code.',
    headline: { label: 'I build things with AI', text: 'And then I sell them, which is what I do at Prosper AI' },
    stats: [
      { value: '3', label: 'Ventures', context: 'Freelance clients, AI consulting for SMEs, and Livea' },
    ],
    wins: [
      { id: 'builder', label: 'Builder', tag: 'What I’ve built', period: '2022 – 2026',
        detail: 'Livea, an AI ticketing system on WhatsApp for property managers. AI for small companies: an HR chatbot on Teams, AI email triage, a tool that reads documents so nobody types them in. And a delivery route optimizer for my first client.' },
      { id: 'ai', label: 'AI engineer', tag: 'Skill', period: '2025 – 2026',
        detail: 'RAG systems and production optimization for pharma at Aizon, and an explainable machine learning model for my thesis that shows why pharma batches lose yield.',
        stat: { value: '9.6/10', context: 'thesis grade' } },
      { id: 'seller', label: 'Technical seller', tag: 'Skill', period: '2025 – 2026',
        detail: 'The engineer in the sales team: discovery, custom demos, RFPs and security questionnaires, then taking what buyers ask for back to product.' },
      { id: 'likes', label: 'What I like', tag: 'How I work', period: 'Always',
        detail: 'Sitting between customers and engineering: understanding the real problem, then shipping something fast to solve it. Build fast, fail fast, learn fast.' },
      { id: 'off', label: 'Off the clock', tag: 'Outside work', period: '2020 – 2024',
        detail: 'Three years as a volunteer basketball coach, hospitality supervisor at Cal Blay and Waitser, and automations for my family’s business. I speak Catalan, Spanish, English and some Portuguese.' },
    ],
    entries: [
      { org: 'Livea', role: 'AI ticketing system (side project)', period: '12/2025 – 01/2026',
        points: ['AI-powered ticketing for real estate managers with WhatsApp integration, automating customer service and property management.', 'Python, LangChain, WhatsApp API, AI agents, React, Nest.js, FastAPI.'] },
      { org: 'AI Consulting for SMEs', role: 'AI integration & consulting (freelance)', period: '02/2025 – 01/2026',
        points: ['HR chatbot on Microsoft Teams (RAG), an email platform with AI-powered decisions, and a document extraction pipeline that cut manual entry by 70%.', 'Python, RAG, knowledge graphs, LLMs and SLMs in the Microsoft environment.'] },
      { org: 'Carns Romeu S.L. & Enna Women', role: 'Freelance projects', period: '11/2022 – 06/2023',
        points: ['Built and deployed a route optimization model for logistics (Python, Java, Google Cloud, Google Maps API).', 'Automated market data collection, aggregation and visualization with privacy compliance.'] },
    ],
    questions: [
      { q: 'How would you describe yourself?', a: 'A builder who works with AI. I like understanding the real problem with the customer, then shipping something fast to solve it.' },
      { q: 'What have you built on your own?', a: 'Livea, an AI ticketing system where tenants write on WhatsApp and an agent files the ticket. For small companies: an HR chatbot on Teams, AI email triage and a document extraction tool.' },
      { q: 'Engineer or salesperson?', a: 'Both, and that’s the point. I can build the demo, answer the security questions and talk to the buyer.' },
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
      { t: '2022 · UAB', d: 'B.S. Data Engineering' },
      { t: '2022–23 · Freelance', d: 'Route optimizer, market data' },
      { t: '2024 · Lawwwing', d: 'Data pipelines intern' },
      { t: '2025–26 · Aizon AI', d: 'AI engineer + technical sales' },
      { t: '2026 · Thesis', d: 'Explainable ML, 9.6/10' },
      { t: '2026 · Prosper AI', d: 'Founding Sales Engineer' },
    ],
    takeaway: 'Data engineering first, then AI, then selling it: each step built on the last.',
    headline: { label: 'Thesis graded 9.6/10', text: 'Explainable machine learning for pharma manufacturing, with Aizon AI' },
    stats: [
      { value: '9.6/10', label: 'Thesis grade', context: 'Bachelor’s thesis at UAB, done with Aizon AI' },
    ],
    wins: [
      { id: 'uab', label: 'UAB', tag: 'Step 1 · Degree', period: '2022 – 2026',
        detail: 'B.S. in Data Engineering at Universitat Autònoma de Barcelona: databases, parallel programming, cloud, big data, statistics, machine learning and deep learning.' },
      { id: 'freelance', label: 'Freelance', tag: 'Step 2 · First clients', period: '2022 – 2023',
        detail: 'A delivery route optimizer for Carns Romeu on Google Cloud, and automated market data for Enna Women.' },
      { id: 'lawwwing', label: 'Lawwwing', tag: 'Step 3 · Internship', period: '2024',
        detail: 'Data Scientist & Product Automation intern: Python and SQL pipelines that found sales leads on their own, with scrapers, PDF parsing and scheduled jobs.' },
      { id: 'aizon', label: 'Aizon AI', tag: 'Step 4 · AI + sales', period: '2025 – 2026',
        detail: 'Technical Sales Engineer & AI Engineer for pharma clients: product demos and demo tools, plus production optimization and RAG systems.' },
      { id: 'thesis', label: 'Thesis', tag: 'Step 5 · Explainable ML', period: '2026',
        detail: 'A model that predicts how much of a pharma batch will be usable, and shows why yield drops so plant engineers can act on it. Done with Aizon AI.',
        stat: { value: '9.6/10', context: 'thesis grade' } },
    ],
    entries: [
      { org: 'Bachelor’s thesis, with Aizon AI', role: 'Interpretable ML for Root Cause Analysis · 9.6/10', period: '06/2026',
        points: ['Designed an Explainable Boosting Machine method for pharma manufacturing that cut prediction error 15.6% vs baseline and outperformed XGBoost.', 'Identified an estimated $5M/year in yield gains (up to $26.8M/year).'] },
      { org: 'Aizon AI', role: 'Technical Sales Engineer & AI Engineer', period: '01/2025 – 06/2026',
        points: ['Supported technical sales, product demos and demo-enabling tools for pharmaceutical clients.', 'AI-driven production optimization, automation tools and RAG systems.'] },
      { org: 'Lawwwing', role: 'Data Scientist & Product Automation intern', period: '09/2024 – 12/2024',
        points: ['Python and SQL systems for lead generation and market analysis: web scraping, PDF parsing, cron jobs on VMs.'] },
      { org: 'Carns Romeu S.L. & Enna Women', role: 'Freelance projects', period: '11/2022 – 06/2023',
        points: ['Route optimization model for logistics (Python, Java, Google Cloud, Google Maps API).', 'Automated market data collection, aggregation and visualization.'] },
      { org: 'Universitat Autònoma de Barcelona', role: 'B.S. in Data Engineering', period: '09/2022 – 2026',
        points: ['Data engineering: relational and NoSQL databases, parallel programming, cloud computing, big data, data security.', 'Data science: statistics, machine learning, deep learning, optimization, signal and image processing.'] },
    ],
    questions: [
      { q: 'Why Data Engineering?', a: 'I like turning messy data into something a person can act on. The degree gave me the plumbing: databases, cloud and big data.' },
      { q: 'What was your thesis about?', a: 'Finding why pharma batches lose yield, in a way people can trust. My model cut prediction error 15.6% vs the baseline, beat XGBoost and found about $5M a year in yield gains. Graded 9.6/10.' },
      { q: 'How did you get into sales?', a: 'At Aizon I did both: AI engineering and technical sales for pharma. Building the demo and selling it turned out to be the part I liked most.' },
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
    tagline: 'Founding Sales Engineer at a voice AI company for healthcare.',
    summary: [
      { t: 'Role', d: 'Founding Sales Engineer, joined as FDE' },
      { t: 'Built', d: 'Demo platform, 60+ custom demos, EHR integrations' },
      { t: 'Results', d: '1,000+ demos · 47 deals · $2.1M won' },
      { t: 'In deals', d: 'RFPs, security, HIPAA' },
    ],
    takeaway: 'Today: the engineer, builder and seller in one role, with numbers to show for it.',
    headline: { label: '$2.1M closed-won', text: '13 deals won as the technical lead, plus $10.6M in open pipeline' },
    stats: [
      { value: '1,000+', label: 'Live demos', context: 'Run by 12+ Account Executives on the platform he built' },
      { value: '47', label: 'Deals supported', context: 'As the technical point of contact' },
      { value: '$2.1M', label: 'Closed-won', context: '13 deals, plus $10.6M still open' },
      { value: '7 of 9', label: 'Won with a custom demo', context: 'Closed deals where he built one, out of 60+ custom demos' },
    ],
    wins: [
      { id: 'fde', label: 'Joined as FDE', tag: 'The journey', period: '07/2026',
        detail: 'Started at Prosper AI, a voice AI company for healthcare, as a Forward Deployed Engineer.' },
      { id: 'founded', label: 'Sales Eng #1', tag: 'The journey', period: '09/2026',
        detail: 'Two months later, founded the Sales Engineering function and became Founding Sales Engineer.' },
      { id: 'platform', label: 'Demo platform', tag: 'What I built', period: '2026',
        detail: 'The platform the whole sales team demos on: voice agents for each specialty and EHR that cover the patient journey, from scheduling and intake to referrals, billing and follow-up.',
        stat: { value: '1,000+', context: 'live demos by 12+ Account Executives' } },
      { id: 'custom', label: 'Custom demos', tag: 'What I built', period: '2026',
        detail: 'A demo of whatever a buyer needs, even when the product can’t do it yet.',
        stat: { value: '7 of 9', context: 'closed deals with a custom demo were won (60+ built)' } },
      { id: 'ehr', label: 'EHR integrations', tag: 'What I built', period: '2026',
        detail: 'Production code for athenaOne, ModMed, eClinicalWorks and gGastro, so what a buyer sees in the demo is what they get after signing.' },
      { id: 'deals', label: 'In the deal', tag: 'Technical sales', period: '2026',
        detail: 'The technical point of contact: RFPs, security and technical questionnaires, integrations, data handling and HIPAA. Recurring buyer needs went back to product and are now full features.',
        stat: { value: '$2.1M', context: 'closed-won across 47 deals supported, plus $10.6M open' } },
    ],
    entries: [
      { org: 'Prosper AI · AI voice agents for healthcare', role: 'Founding Sales Engineer', period: '09/2026 – present',
        points: [
          'Built and owns the demo platform where 12+ Account Executives have run 1,000+ live demos: voice agents for each specialty and EHR, across the whole patient journey.',
          'Founded the Sales Engineering function: built the voice agents and turned each new product into a demo flow.',
          'Supported 47 deals: 13 closed-won worth $2.1M, plus $10.6M in open pipeline. Built 60+ custom demos; 7 of 9 closed deals with one were won.',
          'Technical point of contact in deals: RFPs, security and technical questionnaires, integrations, data handling and HIPAA.',
          'Production code for EHR integrations (athenaOne, ModMed, eClinicalWorks, gGastro), so the demo matches what a client gets after signing.',
          'Turned recurring prospect needs into fully productized capabilities that opened new sales paths.',
        ] },
      { org: 'Prosper AI', role: 'Forward Deployed Engineer', period: '07/2026 – 09/2026',
        points: ['Joined as a Forward Deployed Engineer before founding the Sales Engineering function.'] },
    ],
    questions: [
      { q: 'What do you do at Prosper?', a: 'I’m the Founding Sales Engineer. I built and own the demo platform our 12+ AEs use, turn every new product into a demo, and I’m the technical person in deals.' },
      { q: 'What is your best result?', a: '60+ custom demos for things the product could not do yet. 7 of the 9 closed deals that had one were won.' },
      { q: 'Do you still write code?', a: 'Yes. Production code for EHR integrations like athenaOne, ModMed and eClinicalWorks, so what a buyer sees in the demo is what they get.' },
    ],
    callbacks: {
      who: 'The builder from Who I am is behind the 60+ custom demos: if the product can’t do it yet, I build a demo that does.',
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
