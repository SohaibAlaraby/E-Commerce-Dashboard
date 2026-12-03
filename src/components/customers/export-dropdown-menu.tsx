"use client"
import { useState } from "react";
import ExportModal, { type ExportFormat } from "../common-components/ExportModal";

import { PencilIcon, ShareIcon, TrashIcon } from "lucide-react";
import { RiFileExcel2Line } from "react-icons/ri";
import { BsFiletypeCsv } from "react-icons/bs";
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

//customs
import { PiExport } from "react-icons/pi";
import { fetchAllCustomers } from "@/utils/supabase/services/customers-actions";
import { exportCustomersToExcel } from "@/lib/exports/export-customers-to-excel";
import { exportCustomersToCsv} from "@/lib/exports/export-customers-to-csv";

export function ExportDropdownMenuDestructive() {

   const [open, setOpen] = useState(false);

  const handleExport = async (format: ExportFormat) => {
    const customers = await fetchAllCustomers();
    if (!customers || customers.length === 0) throw new Error("Couldn't get customer data from database");
    try{
      if(format === 'csv'){
        exportCustomersToCsv(customers);
      } else {
        await exportCustomersToExcel(customers);
      }
    }catch(error){
      throw new Error("Export failed");
    }

  };

  return (
    <>
    <Button 
        variant="outline"
        className={`cursor-pointer bg-inherit text-black hover:bg-gray-300`}
        onClick={()=>{setOpen(true)}}
        >
          <PiExport/>
          Export All Customers
    </Button>
    {/* <DropdownMenu>
      <DropdownMenuTrigger 
      render={
        <Button 
        variant="outline"
        className={`cursor-pointer bg-inherit text-black hover:bg-gray-300`}
        onClick={()=>{setOpen(true)}}
        >
          <PiExport/>
          Export
        </Button>
      } />
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <RiFileExcel2Line />
            Excel
          </DropdownMenuItem>
          <DropdownMenuItem>
            <BsFiletypeCsv />
            CSV
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu> */}
    <ExportModal open={open} onClose={() => setOpen(false)} onConfirm={handleExport} />
    </>
  )
}