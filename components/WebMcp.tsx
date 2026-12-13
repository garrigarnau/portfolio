'use client'

import { useEffect } from 'react'
import { PROFILE, WORLDS, getWorld } from '@/lib/career'
import { careerData } from '@/lib/agent'

// WebMCP: lets an AI agent running in the visitor's browser call these tools instead of scraping the page.
// The browser API (navigator.modelContext) is still a proposal, so this only runs where it exists.

type Tool = {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  execute: (input: Record<string, unknown>) => Promise<{ content: { type: 'text'; text: string }[] }>
}
type ModelContext = { provideContext?: (ctx: { tools: Tool[] }) => void; registerTool?: (tool: Tool) => void }

const text = (value: unknown) => ({ content: [{ type: 'text' as const, text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }] })

const TOOLS: Tool[] = [
  {
    name: 'get_profile',
    description: `Who ${PROFILE.name} is: roles, one-line summary, location, contact links and CV URL.`,
    inputSchema: { type: 'object', properties: {} },
    execute: async () => {
      const d = careerData()
      return text({ name: d.name, roles: d.roles, summary: d.summary, location: d.location, contact: d.contact, cv: d.cv })
    },
  },
  {
    name: 'list_islands',
    description: 'The three sections of the career: who he is, his career steps, and his current job at Prosper AI, each with a short summary.',
    inputSchema: { type: 'object', properties: {} },
    execute: async () => text(careerData().islands.map((i) => ({ id: i.id, name: i.name, url: i.url, at_a_glance: i.at_a_glance }))),
  },
  {
    name: 'get_island',
    description: 'Full details for one section: highlights and experience. Use an id from list_islands.',
    inputSchema: { type: 'object', properties: { id: { type: 'string', enum: WORLDS.map((w) => w.id) } }, required: ['id'] },
    execute: async (input) => {
      const island = careerData().islands.find((i) => i.id === input.id)
      return text(island ?? `Unknown island. Use one of: ${WORLDS.map((w) => w.id).join(', ')}`)
    },
  },
  {
    name: 'open_island',
    description: 'Navigate the page to one section so the visitor sees it.',
    inputSchema: { type: 'object', properties: { id: { type: 'string', enum: WORLDS.map((w) => w.id) } }, required: ['id'] },
    execute: async (input) => {
      const w = getWorld(String(input.id))
      if (!w) return text('Unknown island.')
      window.location.assign(`/play/${w.id}`)
      return text(`Opening ${w.short}.`)
    },
  },
]

export default function WebMcp() {
  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext
    if (!mc) return
    try {
      if (mc.provideContext) mc.provideContext({ tools: TOOLS })
      else if (mc.registerTool) TOOLS.forEach((t) => mc.registerTool!(t))
    } catch {
      // An older or different draft of the API: agents can still read /llms.txt.
    }
  }, [])
  return null
}
