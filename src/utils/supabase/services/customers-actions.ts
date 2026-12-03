'use server';

import { 
    getCustomers,
    getCustomersCount,
    getNewCustomersThisMonth,
    getNewCustomersLastMonth,
    getActiveCustomersCountWithnLastSixMonths,
    getAverageLTV,

} from "./customers.service";

export async function fetchAllCustomers(){
    return await getCustomers()
}

export type CustomerKpis = {
  totalCustomersCount:number;
  newCustomersThisMonth: number;
  newCustomersLastMonth: number;
  activeCustomers: number;
  averageLTV: number;
};

//One server action provide all kpis needed for customers page
export async function getCustomersKpis(): Promise<CustomerKpis> {
  const [totalCustomersCount,newCustomersThisMonth, newCustomersLastMonth, activeCustomers, averageLTV] =
    await Promise.all([
      getCustomersCount(),
      getNewCustomersThisMonth(),
      getNewCustomersLastMonth(),
      getActiveCustomersCountWithnLastSixMonths(),
      getAverageLTV(),
    ]);

  return { totalCustomersCount, newCustomersThisMonth, newCustomersLastMonth, activeCustomers, averageLTV };
}

