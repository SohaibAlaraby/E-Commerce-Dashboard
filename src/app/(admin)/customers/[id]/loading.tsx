
import  {Skeleton} from '@/components/common-components/skeleton'

const CARD = 'rounded-xl border border-slate-200 bg-white p-6'

function RowPlaceholder(){
    return(
        <div className='flex gap-1 items-center'>
                <Skeleton className="h-10 w-10" rounded="rounded-xl" />
                <div className="space-y-2 flex-1">
                <Skeleton className="h-3 w-15" rounded="rounded" />
                <Skeleton className="h-4 w-30" rounded="rounded" />
                </div>
        </div>
    );
}

function HeadPlaceholder(){
    return(
        <div className='flex gap-1 items-center'>
                <Skeleton className="h-10 w-10" rounded="rounded-xl" />
                <Skeleton className="h-4 w-30" rounded="rounded" />
        </div>
    );
}

export default function CustomerLoading() {
  return (
    <div role="status" aria-busy="true" className="mx-auto w-full max-w-[1920px] space-y-6 p-6 md:p-8">
      <span className="sr-only">Loading Customer Profile...</span>
        {/* header */}
        <div className={`${CARD} pt-18 sm:pt-24 sm:px-8 flex flex-col items-center gap-4 sm:flex-row sm:items-end`}>
            <Skeleton className="h-34 w-34 shrink-0 ring-4 ring-white sm:h-36 sm:w-36" rounded="rounded-2xl" />
            
            <div className="flex flex-col items-center sm:items-start min-w-0 grow sm:pb-2 space-y-2">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-52" rounded="rounded" />
                {/* <Skeleton className="h-5 w-16" rounded="rounded-full" /> */}
            </div>
            <div className="flex gap-3 items-end">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-24" />
            </div>
        </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        
        <div className='space-y-6 lg:col-span-2'>
            {/* Personal Information */}
            <div className={`${CARD} flex flex-col gap-7`}>
                <HeadPlaceholder/>
                <RowPlaceholder/>
                <RowPlaceholder/>
                <RowPlaceholder/>
            </div>
            {/* Contact Information */}
            <div className={`${CARD} flex flex-col gap-7`}>
                <HeadPlaceholder/>
                <RowPlaceholder/>
                <RowPlaceholder/>
            </div>
            {/* Addresses */}
            <div className={`${CARD} flex flex-col gap-3.5`}>
                <HeadPlaceholder/>
                <Skeleton className='w-full h-48'/>
            </div>
        </div>
        <div className='space-y-6'>
            {/* Account */}
            <div className={`${CARD} flex flex-col gap-7`}>
                <HeadPlaceholder/>
                <RowPlaceholder/>
                <RowPlaceholder/>
                <RowPlaceholder/>
                <RowPlaceholder/>
            </div>
            {/* Timeline */}
            <div className={`${CARD} flex flex-col gap-7`}>
                <HeadPlaceholder/>
                <RowPlaceholder/>
                <RowPlaceholder/>
            </div>
        </div>
      </div>
    </div>
  )
}