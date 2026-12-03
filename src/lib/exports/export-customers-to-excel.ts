import ExcelJS from 'exceljs';

import {type Customer} from '@/utils/types/customer.type';

export async function exportCustomersToExcel(
  customers: Customer[],
  fileName = 'customers.xlsx',
  autoDownload = true
) {
  // 1. Create a workbook and add a worksheet
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Customers', {
    views: [{ rightToLeft: false }],
  });

  // 2. Define columns, keys, and widths
  worksheet.columns = [
      { header: 'Name', key: 'name', width: 25 },
      { header: 'ID', key: 'id', width: 42 },
    { header: 'Email', key: 'email', width: 36 },
    { header: 'Gender', key: 'gender', width: 16 },
    { header: 'Phone', key: 'phone', width: 25 },
    { header: 'Status', key: 'status', width: 16 },
    { header: 'Role', key: 'role', width: 16 },
  ];

  // 3. Style the header row
  const headerRow = worksheet.getRow(1);
  headerRow.font = { bold: true };
  headerRow.alignment = { vertical: 'middle', horizontal: 'left' };

  // 4. Add data rows
  const rows = customers.map((customer) => ({
    id: customer.id,
    name: customer.firstName + " " + customer.lastName,
    email: customer.email,
    gender: customer.gender,
    phone: customer.phone,
    status: customer.status,
    role: customer.role,
  }));
  worksheet.addRows(rows);

  // 5. Write to an ArrayBuffer, convert to a Blob, and trigger download
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });

  if(autoDownload && typeof window !== undefined){
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName.endsWith('.xlsx') ? fileName : `${fileName}.xlsx`;
        document.body.appendChild(link);
        link.click();

        // 6. Clean up temporary resources
        link.remove();
        URL.revokeObjectURL(url);
    }
    return blob;
}