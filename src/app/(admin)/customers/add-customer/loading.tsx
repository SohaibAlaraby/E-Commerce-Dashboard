import {Skeleton} from "@/components/common-components/skeleton" 

function FieldSkeleton({ inputClassName = 'h-8' }: { inputClassName?: string }) {
  return (
    <div className="space-y-2">
      {/* label */}
      <Skeleton className="h-4 w-24" rounded="rounded" />
      {/* input */}
      <Skeleton className={`w-full ${inputClassName}`} />
    </div>
  )
}

export default function Loading() {
  return (
    <div role="status" aria-busy="true" className="flex justify-center items-start min-h-full">
      <span className="sr-only">Loading Page...</span>
      <div className="w-full bg-white p-4 md:p-8 border shadow rounded-2xl  max-w-xl md:max-w-2xl mx-2 my-5 flex flex-col gap-5">
        <Skeleton className="h-8 w-48 mb-8" />
        <div className="grid gap-4 grid-cols-2">
          <FieldSkeleton/>
          <FieldSkeleton/>
        </div>
        <FieldSkeleton/>
        <div className="grid gap-4 grid-cols-2">
          <FieldSkeleton/>
          <FieldSkeleton/>
        </div>
        <div className="grid gap-4 grid-cols-2">
          <FieldSkeleton/>
          <FieldSkeleton/>
        </div>
        <FieldSkeleton/>
        <FieldSkeleton/>
        <FieldSkeleton/>
        <div className="flex justify-end gap-2 pt-5">
          <Skeleton className="h-8 w-17" />
          <Skeleton className="h-8 w-17" />
        </div>
      </div>
    </div>
  )
}