// Error boundaries must be Client Components
'use client' 

import {type ErrorPageProps, type ReasonType} from "@/components/common-components/error"; 
import CustomeError from "@/components/common-components/error"; 

const Title = "Couldn't load customers";
const PARAGRAPH = "Something went wrong while fetching customers data.";
 
export const REASONS:ReasonType[] = [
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


  return (
    <CustomeError 
    title={Title}
    paragraph={PARAGRAPH}
    reasons={REASONS}
    error={error}
    retry={retry}
    unstable_retry={unstable_retry}
    reset={reset}
    />
  )
}