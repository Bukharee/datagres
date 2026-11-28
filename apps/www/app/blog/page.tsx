import type { Metadata } from 'next'
import { cookies } from 'next/headers'

import { BLOG_VIEW_COOKIE, isBlogView, type BlogView } from './blog-view'
import BlogClient from './BlogClient'
import SectionContainer from '@/components/Layouts/SectionContainer'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { canonicalAlternates } from '@/lib/canonical'
import { breadcrumbListSchema, serializeJsonLd } from '@/lib/json-ld'
import { getSortedPosts } from '@/lib/posts'

export const metadata: Metadata = {
  alternates: {
    ...canonicalAlternates('/blog'),
    types: {
      'application/rss+xml': [
        { url: 'https://supabase.com/rss.xml', title: 'RSS feed for the Supabase blog' },
      ],
    },
  },
  title: 'Supabase Blog: the Postgres development platform',
  description: 'Get all your Supabase News on the Supabase blog.',
  openGraph: {
    title: 'Supabase Blog: the Postgres development platform',
    description: 'Get all your Supabase News on the Supabase blog.',
    url: 'https://supabase.com/blog',
    images: [{ url: 'https://supabase.com/images/og/supabase-og.png' }],
  },
}

const INITIAL_POSTS_LIMIT = 25

export default async function BlogPage() {
  const staticPostsData = getSortedPosts({ directory: '_blog', runner: '** BLOG PAGE **' })

  const allPosts = [...staticPostsData].sort((a, b) => {
    const dateA = new Date(a.date || a.formattedDate).getTime()
    const dateB = new Date(b.date || b.formattedDate).getTime()
    return dateB - dateA
  })

  // The featured post + secondary spotlights are derived from the head of this
  // list inside BlogClient; chrome (nav, footer, container) comes from the blog
  // route's layout.tsx.
  const initialPosts = allPosts.slice(0, INITIAL_POSTS_LIMIT)

  const initialView: BlogView = 'list'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbListSchema(breadcrumbs.blogIndex)),
        }}
      />
      <BlogClient
        initialBlogs={initialPosts}
        totalPosts={allPosts.length}
        initialView={initialView}
      />
    </>
  )
}
