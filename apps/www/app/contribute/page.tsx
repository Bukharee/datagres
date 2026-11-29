import { Hero } from '~/components/Contribute/Hero'
import { UnansweredThreads } from '~/components/Contribute/UnansweredThreads'
import DefaultLayout from '~/components/Layouts/Default'
import { ContributeGuard } from './ContributeGuard'

// eslint-disable-next-line no-restricted-exports
export default async function ContributePage() {
  const product_area = undefined
  const channel = undefined
  const stack = undefined
  const search = undefined

  return (
    <ContributeGuard>
      <DefaultLayout>
        <main className="min-h-screen flex flex-col items-center">
          <div className="flex-1 w-full flex flex-col gap-20 items-center">
            <div className="flex-1 flex flex-col gap-6 w-full">
              <div className="max-w-5xl mx-auto px-5 w-full">
                <Hero />
              </div>
              <UnansweredThreads
                product_area={product_area}
                channel={channel}
                stack={stack}
                search={search}
              />
            </div>
          </div>
        </main>
      </DefaultLayout>
    </ContributeGuard>
  )
}
