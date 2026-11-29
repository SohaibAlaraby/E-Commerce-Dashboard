// 'use client';

// export default function CustomerError({error}){
//     return (

//         <div className="flex flex-col items-center pt-16 gap-2.5">
//             <h2 className="text-3xl font-semibold text-red-400">Error just happend</h2>
            
//         </div>
//     );
// }

'use client' // Error boundaries must be Client Components

// Path: app/customers/error.tsx
import Link from 'next/link'
import { useEffect, useTransition } from 'react'

type ErrorPageProps = {
  error: unknown
  retry?: () => void // Next.js 16.3+
  unstable_retry?: () => void // Next.js 16.2
  reset?: () => void // older versions
}

const REASONS = [
  { title: 'Database unreachable', hint: 'The server is down or under maintenance.' },
  { title: 'Request timed out', hint: 'The query took too long to respond.' },
  { title: 'Access denied', hint: 'Your session expired or you lack permission.' },
  { title: 'Network problem', hint: 'Your internet connection is weak or offline.' },
]

export default function CustomersError({
  error,
  retry,
  unstable_retry,
  reset,
}: ErrorPageProps) {
  const [isPending, startTransition] = useTransition()

  // Links this error to the server logs without exposing details
  const digest =
    error instanceof Error ? (error as Error & { digest?: string }).digest : undefined

  useEffect(() => {
    console.error(error)
  }, [error])

  function handleRetry() {
    startTransition(() => {
      const attempt = retry ?? unstable_retry ?? reset
      attempt?.()
    })
  }

  return (
    <div
      dir="ltr"
      lang="en"
      className="flex justify-center bg-linear-to-b from-slate-50 to-slate-100 px-4 pt-8 text-left"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        <div className="h-1.5 bg-linear-to-r from-rose-500 to-orange-400" />

        <div className="p-6 sm:p-8">
          <header role="alert" className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-600 ring-8 ring-rose-50/50">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-7"
              >
                <path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
              </svg>
            </div>
            <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
              Couldn&apos;t load customers
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Something went wrong while fetching customers data.
            </p>
          </header>

          <h2 className="mt-8 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Possible reasons
          </h2>
          <ol className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
            {REASONS.map((reason, index) => (
              <li key={reason.title} className="flex items-start gap-3 p-4">
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600"
                >
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{reason.title}</p>
                  <p className="text-sm text-slate-500">{reason.hint}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleRetry}
              disabled={isPending}
              className="flex-1 rounded-lg bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-wait disabled:opacity-60 cursor-pointer"
            >
              {isPending ? 'Retrying…' : 'Try again'}
            </button>
            <Link
              href="/"
              className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Back to home
            </Link>
          </div>

          {digest && (
            <p className="mt-5 text-center text-xs text-slate-400">
              Error code:{' '}
              <code className="select-all rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">
                {digest}
              </code>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}