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