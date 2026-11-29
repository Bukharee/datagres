import { listCatalogPartners } from '~/lib/marketplaceDb'
import type { Metadata } from 'next'
import { unstable_cache } from 'next/cache'
import { Suspense } from 'react'

import IntegrationsContent from './IntegrationsContent'
import { canonicalAlternates } from '@/lib/canonical'

const REVALIDATE = 1800

const getPartners = unstable_cache(listCatalogPartners, ['partner-catalog'], {
  revalidate: REVALIDATE,
})

const META_TITLE = 'Partners building with Datagres'
const META_DESCRIPTION =
  'Browse companies that build on Datagres, integrate with Datagres, or both.'

export const metadata: Metadata = {
  alternates: canonicalAlternates('/partners/catalog'),
  title: META_TITLE,
  description: META_DESCRIPTION,
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: 'https://supabase.com/partners/catalog',
    images: [{ url: 'https://supabase.com/images/og/integrations.png' }],
  },
}

export default async function IntegrationPartnersPage() {
  const partners = await getPartners()

  return (
    <Suspense fallback={null}>
      <IntegrationsContent
        initialPartners={partners}
        metaTitle={META_TITLE}
        metaDescription={META_DESCRIPTION}
      />
    </Suspense>
  )
}
