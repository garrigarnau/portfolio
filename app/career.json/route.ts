import { careerData } from '@/lib/agent'

// The same content as JSON, for agents that prefer structured data.
export const dynamic = 'force-static'

export function GET() {
  return Response.json(careerData())
}
