import type { SowHtmlBuilder } from '@/lib/sow/registry'
import { buildDeerConnectionSowHtml } from '@/content/sow/deer-connection-phase-one-html'
import { deerConnectionMeta } from '@/content/sow/deer-connection-phase-one-meta'
import { buildDeerConnectionSupportSowHtml } from '@/content/sow/deer-connection-support-html'
import { deerConnectionSupportMeta } from '@/content/sow/deer-connection-support-meta'

const htmlBuilders: Record<string, SowHtmlBuilder> = {
  [deerConnectionMeta.slug]: buildDeerConnectionSowHtml,
  [deerConnectionSupportMeta.slug]: buildDeerConnectionSupportSowHtml,
}

export function getSowHtmlBuilder(slug: string): SowHtmlBuilder | null {
  return htmlBuilders[slug] ?? null
}
