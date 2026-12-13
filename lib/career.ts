// Single source of truth for the /play experience.
// Every fact here comes from the CV (public/Arnau_Garriga_Torne_CV.pdf).
// The game, the skip views and the "read everything" page all render from this file.

export type WorldId = 'data' | 'builder' | 'sales' | 'prosper'
export type MiniGameId = 'root-cause' | 'route-rush' | 'objection-handler' | 'demo-day'

export type Win = { id: string; label: string; detail: string }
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
  /** What the visitor carries into the next worlds. Shown in the journal. */
  takeaway: string
  /** The headline fact revealed by the "?" block. */
  headline: { label: string; text: string }
  wins: Win[]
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
  oneLiner: 'A data engineer with an AI background who builds things and sells them.',
}

export const WORLDS: World[] = [
  {
    id: 'data',
    order: 1,
    short: 'Data & AI',
    title: 'Data Engineer with an AI background',
    period: '2022 – 2026',
    tagline: 'The foundation: data pipelines, machine learning and RAG.',
    takeaway: 'An engineer first: data pipelines, ML models and RAG systems.',
    headline: { label: 'B.S. Data Engineering', text: 'Universitat Autònoma de Barcelona, 2022 – 2026' },
    wins: [
      { id: 'thesis', label: 'Thesis 9.6/10', detail: 'Interpretable ML for root cause analysis, with Aizon AI.' },
      { id: 'error', label: '−15.6% error', detail: 'Explainable Boosting Machine vs baseline, and it beat XGBoost.' },
      { id: 'yield', label: '~$5M/yr yield', detail: 'Estimated yearly yield gains found in pharma manufacturing (up to $26.8M).' },
      { id: 'rag', label: 'RAG at Aizon', detail: 'Retrieval-Augmented Generation and production optimization tools.' },
    ],
    entries: [
      {
        org: 'Universitat Autònoma de Barcelona',
        role: 'B.S. in Data Engineering',
        period: '09/2022 – 2026',
        points: [
          'Data engineering: relational and NoSQL databases, parallel programming, cloud computing, big data, data security.',
          'Data science: statistics, machine learning, deep learning, optimization, signal and image processing.',
        ],
      },
      {
        org: 'Bachelor’s thesis, with Aizon AI',
        role: 'Interpretable ML for Root Cause Analysis · 9.6/10',
        period: '06/2026',
        points: [
          'Designed an Explainable Boosting Machine method for pharma manufacturing that cut prediction error 15.6% vs baseline and outperformed XGBoost.',
          'Identified an estimated $5M/year in yield gains (up to $26.8M/year).',
        ],
      },
      {
        org: 'Aizon AI',
        role: 'AI Engineer (with Technical Sales)',
        period: '01/2025 – 06/2026',
        points: ['AI-driven production optimization, automation tools and RAG systems for pharmaceutical clients.'],
      },
      {
        org: 'Lawwwing',
        role: 'Data Scientist & Product Automation intern',
        period: '09/2024 – 12/2024',
        points: ['Python and SQL systems for lead generation and market analysis: web scraping, PDF parsing, cron jobs on VMs.'],
      },
    ],
    questions: [
      {
        q: 'What kind of engineer are you?',
        a: 'A data engineer who moved into AI. The degree gave me databases, cloud and big data. At Aizon I built RAG systems and production optimization for pharma.',
      },
      {
        q: 'What was your thesis about?',
        a: 'Finding why pharma batches lose yield, in a way people can trust. My Explainable Boosting Machine cut prediction error 15.6% vs baseline, beat XGBoost and found about $5M a year in yield gains. Graded 9.6/10.',
      },
      {
        q: 'What did you do before Aizon?',
        a: 'At Lawwwing I built Python and SQL pipelines for lead generation: scrapers, PDF parsing and scheduled jobs on VMs.',
      },
    ],
    callbacks: {},
    miniGame: {
      id: 'root-cause',
      name: 'Root Cause',
      pitch: 'A plant lost 8% of its yield. Guess the main driver, then see what the thesis model finds.',
    },
    colors: { land: '#3cc49a', ground: '#2f6b5c', grass: '#3cc49a', sky: ['#a8ecd8', '#e8fbf5'] },
  },
  {
    id: 'builder',
    order: 2,
    short: 'Builder',
    title: 'Builder & entrepreneur',
    period: '2022 – 2026',
    tagline: 'Side projects and paying clients since 2022.',
    takeaway: 'Builds and ships for real customers, on his own initiative.',
    headline: { label: 'First client in 2022', text: 'A delivery route optimizer, live on Google Cloud' },
    wins: [
      { id: 'route', label: 'Route optimizer', detail: 'Logistics routing for Carns Romeu with Python, Java and the Google Maps API.' },
      { id: 'teams', label: 'HR bot on Teams', detail: 'A RAG chatbot for an SME’s HR questions inside Microsoft Teams.' },
      { id: 'extract', label: '−70% data entry', detail: 'A document extraction pipeline that cut manual entry by 70%.' },
      { id: 'livea', label: 'Livea shipped', detail: 'AI ticketing for property managers, over WhatsApp.' },
    ],
    entries: [
      {
        org: 'Livea',
        role: 'AI ticketing system (side project)',
        period: '12/2025 – 01/2026',
        points: [
          'AI-powered ticketing for real estate managers with WhatsApp integration, automating customer service and property management.',
          'Python, LangChain, WhatsApp API, AI agents, React, Nest.js, FastAPI.',
        ],
      },
      {
        org: 'AI Consulting for SMEs',
        role: 'AI integration & consulting (freelance)',
        period: '02/2025 – 01/2026',
        points: [
          'HR chatbot on Microsoft Teams (RAG), an email platform with AI-powered decisions, and a document extraction pipeline that cut manual entry by 70%.',
          'Python, RAG, knowledge graphs, LLMs and SLMs in the Microsoft environment.',
        ],
      },
      {
        org: 'Carns Romeu S.L. & Enna Women',
        role: 'Freelance projects',
        period: '11/2022 – 06/2023',
        points: [
          'Built and deployed a route optimization model for logistics (Python, Java, Google Cloud, Google Maps API).',
          'Automated market data collection, aggregation and visualization with privacy compliance.',
        ],
      },
    ],
    questions: [
      {
        q: 'What have you built on your own?',
        a: 'Livea, an AI ticketing system where tenants write on WhatsApp and an agent sorts and files the ticket. For SMEs: an HR chatbot on Teams, an AI email platform and a document pipeline that cut manual entry 70%.',
      },
      {
        q: 'Why build on the side?',
        a: 'Shipping something for a paying customer teaches me faster than anything else. My first one, in 2022, was a route optimizer for a family meat business.',
      },
    ],
    callbacks: {
      data: 'Remember the RAG systems from Data & AI? The same idea powers the HR chatbot I built on Teams.',
    },
    miniGame: {
      id: 'route-rush',
      name: 'Route Rush',
      pitch: 'Plan a delivery van’s route by hand, then race the optimizer from Arnau’s first freelance job.',
    },
    colors: { land: '#ef6c98', ground: '#8a3c5a', grass: '#ef6c98', sky: ['#ffc2d6', '#fff0f5'] },
  },
  {
    id: 'sales',
    order: 3,
    short: 'Tech Sales',
    title: 'Technical sales & go-to-market',
    period: '2025 – 2026',
    tagline: 'Between the buyer and the engineers, speaking both languages.',
    takeaway: 'Can run a deal end to end: discovery, demo, security review, close.',
    headline: { label: 'Founded Sales Engineering', text: 'Built the function from zero at Prosper AI' },
    wins: [
      { id: 'pharma', label: 'Pharma demos', detail: 'Technical sales and demos for pharmaceutical clients at Aizon.' },
      { id: 'rfp', label: 'RFPs + HIPAA', detail: 'RFPs, security and technical questionnaires, HIPAA questions.' },
      { id: 'needs', label: 'Needs → product', detail: 'Turned recurring buyer needs into fully productized capabilities.' },
      { id: 'founded', label: 'Sales Eng #1', detail: 'Founded the Sales Engineering function at Prosper AI.' },
    ],
    entries: [
      {
        org: 'Aizon AI',
        role: 'Technical Sales Engineer',
        period: '01/2025 – 06/2026',
        points: ['Supported technical sales, product demos and demo-enabling tools for pharmaceutical clients.'],
      },
      {
        org: 'Prosper AI',
        role: 'Founding Sales Engineer',
        period: '09/2026 – present',
        points: [
          'Founded the Sales Engineering function and turned each new product into a demo flow, scaling both as the sales team grew.',
          'Technical point of contact in deals: RFPs, security and technical questionnaires, integrations, data handling and HIPAA.',
          'Bridged sales and product: recurring prospect needs became fully productized capabilities that opened new sales paths.',
        ],
      },
    ],
    questions: [
      {
        q: 'Why sales, as an engineer?',
        a: 'Because the best demo is the one built for that buyer. I started with technical sales for pharma at Aizon, then founded Sales Engineering at Prosper.',
      },
      {
        q: 'What do you do in a deal?',
        a: 'Discovery, the custom demo, the RFP and security questionnaire, and every integration question. Then I take what buyers keep asking for back to product.',
      },
    ],
    callbacks: {
      data: 'Being an engineer is why I can answer the integration and security questions myself, without waiting on the dev team.',
      builder: 'Building for my own clients taught me to listen first and build second. That is most of discovery.',
    },
    miniGame: {
      id: 'objection-handler',
      name: 'Objection Handler',
      pitch: 'Three tough buyer objections. Pick the answer that keeps the deal alive.',
    },
    colors: { land: '#e0a03a', ground: '#8a5a3a', grass: '#e0a03a', sky: ['#ffd9a8', '#fff3e0'] },
  },
  {
    id: 'prosper',
    order: 4,
    short: 'Prosper AI',
    title: 'Prosper AI, now',
    period: '07/2026 – present',
    tagline: 'Founding Sales Engineer. Everything from the other worlds, in one job.',
    takeaway: 'Today: the engineer, builder and seller in one role, with numbers to show for it.',
    headline: { label: '$10.6M open pipeline', text: 'On top of 13 closed-won deals worth $2.1M' },
    wins: [
      { id: 'demos', label: '1,000+ demos', detail: 'Live demos run by 12+ Account Executives on the platform Arnau built and owns.' },
      { id: 'deals', label: '47 deals', detail: 'Deals supported as the technical point of contact.' },
      { id: 'won', label: '$2.1M closed-won', detail: '13 closed-won deals, plus $10.6M in open pipeline.' },
      { id: 'custom', label: '7/9 won w/ demo', detail: '60+ custom demos built for needs the product did not cover yet. 7 of 9 closed deals with one were won.' },
    ],
    entries: [
      {
        org: 'Prosper AI · AI voice agents for healthcare',
        role: 'Founding Sales Engineer',
        period: '09/2026 – present',
        points: [
          'Built and owns the demo platform where 12+ Account Executives have run 1,000+ live demos: voice agents for each specialty and EHR, across the whole patient journey.',
          'Supported 47 deals: 13 closed-won worth $2.1M, plus $10.6M in open pipeline.',
          'Built 60+ custom demos for needs the product did not yet cover; 7 of 9 closed deals with one were won.',
          'Production code for EHR integrations (athenaOne, ModMed, eClinicalWorks, gGastro), so the demo matches what a client gets after signing.',
        ],
      },
      {
        org: 'Prosper AI',
        role: 'Forward Deployed Engineer',
        period: '07/2026 – 09/2026',
        points: ['Joined as a Forward Deployed Engineer before founding the Sales Engineering function.'],
      },
    ],
    questions: [
      {
        q: 'What do you do at Prosper?',
        a: 'I’m the Founding Sales Engineer. I built and own the demo platform our 12+ AEs use, turn every new product into a demo, and I’m the technical person in deals.',
      },
      {
        q: 'What is your best result?',
        a: '60+ custom demos for things the product could not do yet. 7 of the 9 closed deals that had one were won.',
      },
      {
        q: 'Do you still write code?',
        a: 'Yes. Production code for EHR integrations like athenaOne, ModMed and eClinicalWorks, so what a buyer sees in the demo is what they get.',
      },
    ],
    callbacks: {
      data: 'The engineering from Data & AI is how I write the EHR integrations myself.',
      builder: 'The builder habit is behind the 60+ custom demos: if the product can’t do it yet, I build a demo that does.',
      sales: 'And the deal work from Tech Sales is now 47 deals and $2.1M closed-won.',
    },
    miniGame: {
      id: 'demo-day',
      name: 'Demo Day',
      pitch: 'A buyer joins in 30 seconds. Answer three discovery questions and watch the demo build itself.',
    },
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

/** Quick picks on the map, so a recruiter can go straight to what matters to them. */
export const QUICK_PICKS: { label: string; world: WorldId }[] = [
  { label: 'Sales Engineering', world: 'sales' },
  { label: 'AI / Data Engineering', world: 'data' },
  { label: 'A founding team', world: 'builder' },
  { label: 'Just the latest job', world: 'prosper' },
]
