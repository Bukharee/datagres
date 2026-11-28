import { getCatalogPartner } from '~/lib/marketplaceDb'
import supabase from '~/lib/supabaseMisc'
import { notFound, redirect } from 'next/navigation'

type Params = { slug: string }

export async function generateStaticParams() {
  return [{ slug: '_placeholder' }]
}

export default async function PartnerLegacyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  if (slug === '_placeholder') return null

  const { data: partner } = await supabase
    .from('partners')
    .select('slug, type')
    .eq('approved', true)
    .eq('slug', slug)
    .single()

  if (!partner || partner.type === 'expert') notFound()

  const catalogPartner = await getCatalogPartner(partner.slug)

  redirect(catalogPartner ? `/partners/catalog/${partner.slug}` : '/partners/catalog')
}
