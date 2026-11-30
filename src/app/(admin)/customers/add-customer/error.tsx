// Error boundaries must be Client Components
'use client' 

import {type ErrorPageProps, type ReasonType} from "@/components/common-components/error"; 
import CustomeError from "@/components/common-components/error"; 
import {REASONS} from "../error";

const Title = "Couldn't add customer";
const PARAGRAPH = "Something went wrong while Adding customer";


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