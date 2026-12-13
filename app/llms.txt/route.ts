import { careerMarkdown } from '@/lib/agent'

// llms.txt: the whole career as Markdown, for AI agents. https://llmstxt.org
export const dynamic = 'force-static'

export function GET() {
  return new Response(careerMarkdown(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
