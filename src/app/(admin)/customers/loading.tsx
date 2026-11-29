
// Path: app/customers/loading.tsx

// A single gray block whose shade fades in and out while loading
export function Skeleton({
  className = '',
  rounded = 'rounded-lg',
}: {
  className?: string
  rounded?: string
}) {
  return (
    <div
      className={`animate-pulse bg-slate-200 motion-reduce:animate-none ${rounded} ${className}`}
    />
  )
}

export default function CustomersLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="min-h-screen bg-slate-50 p-4 md:p-8 max-w-[1920px] mx-auto"
    >
      <span className="sr-only">Loading customers…</span>

      <div aria-hidden="true" className="flex flex-col gap-10">
        {/* Header */}
        <header className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-2">
          <div className="space-y-3">
            <Skeleton className="h-6 w-40 sm:w-56" />
            {/* <Skeleton className="h-4 w-28 sm:w-80" /> */}
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 w-10 sm:w-15" />
            <Skeleton className="h-8 w-20 sm:w-28" />
            {/* <Skeleton rounded="rounded-full" className="h-10 w-10" /> */}
          </div>
        </header>

        {/* 4 square cards: 2 per row on phones, 4 side by side on larger screens */}
        <section className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4 md:gap-5">
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 h-75"
            >
              <Skeleton className="h-10 w-10 self-end" />
              <div className="space-y-3">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-3 w-full" />
              </div>
            </div>
          ))}
        </section>

        {/* Bottom rectangle */}

        <div className="flex flex-col gap-5">
            <Skeleton rounded="rounded-2xl" className="h-10 w-full sm:w-2/3 lg:w-1/3"></Skeleton>
            <Skeleton rounded="rounded-2xl" className="h-100 w-full" />
        </div>
      </div>
    </div>
  )
}