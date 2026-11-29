import { InputForm } from "@/components/customers/add-customer-form";

export default async function AddCustomer(){
    return(
        <div className="flex justify-center items-start min-h-full">
            <InputForm/>
        </div>
    );
}