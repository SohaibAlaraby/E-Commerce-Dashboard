
import { getCustomerById } from "@/utils/supabase/services/customers.service";
import CustomerProfile from '@/components/customers/customer-profile/customer-profile';
import { notFound } from "next/navigation";
interface PageProps {
  params: Promise<{ id: string }>;
}


export default async function CustomerPage({params}:PageProps){
    //In Next.js latest version params return a promise
    const { id: customerId } = await params;
    const customer = await getCustomerById(customerId);
    await new Promise((resolve)=>{setTimeout(resolve,5000)})
    if(!customer) {
        notFound();
    }

    console.log(customer);
    return (
        <>
            <CustomerProfile customer={customer} />
        </>
    );
}