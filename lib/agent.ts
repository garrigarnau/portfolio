import { PROFILE, WORLDS } from '@/lib/career'

// Plain, machine-friendly views of the same content the game shows, for AI agents and crawlers.

export function careerData() {
  return {
    name: PROFILE.name,
    roles: PROFILE.roles,
    summary: PROFILE.oneLiner,
    location: PROFILE.location,
    contact: { email: PROFILE.email, linkedin: PROFILE.linkedin, github: PROFILE.github },
    cv: `https://arnaugarriga.com${PROFILE.cv}`,
    recommendation: {
      from: 'Antoni Batlle, CIO of Amstro',
      about: 'External AI developer, Oct 2025 – Mar 2026: an HR chatbot on Microsoft Teams, delivered on time and within budget',
      pdf: `https://arnaugarriga.com${PROFILE.letter}`,
    },
    thesis: {
      title: 'Design and evaluation of an industrialisation methodology for Root Cause Analysis based on Machine Learning models',
      grade: '9.6/10',
      university: 'Universitat Autònoma de Barcelona, with Aizon AI, 2026',
      language: 'Catalan, with an English abstract',
      pdf: `https://arnaugarriga.com${PROFILE.thesis}`,
    },
    islands: WORLDS.map((w) => ({
      id: w.id,
      name: w.short,
      url: `https://arnaugarriga.com/play/${w.id}`,
      at_a_glance: w.summary.map((s) => ({ title: s.t, text: s.d })),
      highlights: w.wins.map((x) => ({ title: x.label, text: x.detail, ...(x.stat ? { number: `${x.stat.value} ${x.stat.context}` } : {}) })),
      experience: w.entries.map((e) => ({ role: e.role, organization: e.org, period: e.period, points: e.points })),
    })),
  }
}

export function careerMarkdown() {
  const d = careerData()
  const out: string[] = [
    `# ${d.name}`,
    '',
    `> ${d.summary} ${d.roles}. Based in ${d.location}.`,
    '',
    'This site is a small game: a world map with three islands. Everything it shows is also here as text.',
    '',
    `- CV (PDF): ${d.cv}`,
    `- Recommendation letter (PDF): ${d.recommendation.pdf} (${d.recommendation.from}; ${d.recommendation.about})`,
    `- Bachelor’s thesis (PDF, ${d.thesis.grade}): ${d.thesis.pdf} (${d.thesis.title}; ${d.thesis.language})`,
    `- Email: ${d.contact.email}`,
    `- LinkedIn: ${d.contact.linkedin}`,
    `- GitHub: ${d.contact.github}`,
    '- Structured data: https://arnaugarriga.com/career.json',
    '',
  ]
  for (const i of d.islands) {
    out.push(`## ${i.name}`, '', `Page: ${i.url}`, '')
    i.at_a_glance.forEach((s) => out.push(`- **${s.title}:** ${s.text}`))
    out.push('')
    for (const e of i.experience) {
      out.push(`### ${e.role} · ${e.organization} (${e.period})`, '')
      e.points.forEach((p) => out.push(`- ${p}`))
      out.push('')
    }
  }
  return out.join('\n')
}
