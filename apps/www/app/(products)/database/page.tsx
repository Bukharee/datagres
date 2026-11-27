import type { Metadata } from 'next'

import { ApiSection } from './_components/ApiSection'
import { DatabaseContent } from './_components/DatabaseContent'
import { canonicalAlternates } from '@/lib/canonical'
import { mdAlternates } from '@/lib/md-alternates'

export const metadata: Metadata = {
  title: 'Postgres Database | Datagres',
  description:
    'Every Datagres project is a Postgres database. Use our relational database on its own, or with the rest of the Datagres platform. Start for free. 100% portable with no vendor lock-in.',
  alternates: {
    ...canonicalAlternates('/database'),
    ...mdAlternates('database'),
  },
}

export default function DatabasePage() {
  return <DatabaseContent apiSlot={<ApiSection />} />
}
