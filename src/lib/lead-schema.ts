import { z } from 'zod'
import { interests } from './site'

import { campaignKeys, campaignPattern, maxCampaignLength } from './campaign'

const campaignValue = z.string().trim().max(maxCampaignLength).regex(campaignPattern)
const interestSlugs = interests.map(item => item.slug)

export const leadSchema = z.strictObject({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(120),
  email: z.email().trim().toLowerCase().max(160),
  whatsapp: z.string().trim().max(24).refine(value => !value || (/^\+?[\d ().-]+$/.test(value) && /^\d{10,15}$/.test(value.replace(/\D/g, '')))),
  sector: z.string().trim().max(100),
  interest: z.enum(interestSlugs),
  difficulty: z.string().trim().max(800),
  source: z.enum(['site', 'indicacao', 'busca', 'redes-sociais', 'outro']),
  campaign: z.partialRecord(z.enum(campaignKeys), campaignValue),
  website: z.literal(''),
})

export type Lead = Omit<z.infer<typeof leadSchema>, 'website'>
