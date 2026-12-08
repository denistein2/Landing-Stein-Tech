import { publicAssistantConfig } from '@/lib/assistant/config'

export const dynamic = 'force-dynamic'

export function GET() {
  return Response.json(publicAssistantConfig, {
    headers: { 'Cache-Control': 'public, max-age=300' },
  })
}
