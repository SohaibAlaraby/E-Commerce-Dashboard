import type { Customer } from '@/utils/types/customer.type';

/**
 * Escapes a single CSV cell value to handle commas, double quotes, and line breaks safely.
 */
function escapeCsvCell(value: unknown): string {
  const str = value === null || value === undefined ? '' : String(value);
  // Double any existing quotes per RFC 4180 CSV rules
  const escaped = str.replace(/"/g, '""');
  // Wrap the cell in quotes if it contains delimiters or newlines
  return /[",\n\r]/.test(escaped) ? `"${escaped}"` : escaped;
}

/**
 * Converts an array of customers into a CSV File, optionally triggers a browser download,
 * and returns the generated File instance.
 */
export function exportCustomersToCsv(
  customers: Customer[],
  fileName = 'customers.csv',
  autoDownload = true
): File {
  // Define column headers for the exported CSV
  const headers = ['ID', 'Name', 'Gender', 'Email', 'Phone', 'Status', 'Role'];

  // Map customer records into ordered row arrays matching the headers
  const rows = customers.map((customer) => [
    customer.id,
    customer.firstName + " " + customer.lastName,
    customer.gender,
    customer.email,
    customer.phone,
    customer.status,
    customer.role,
  ]);

  // Join cells with commas and rows with CRLF line endings
  const csvText = [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');

  // Ensure the file name ends with the .csv extension
  const normalizedFileName = fileName.endsWith('.csv')
    ? fileName
    : `${fileName}.csv`;

  // Prepend a UTF-8 BOM (\uFEFF) so Excel renders non-ASCII characters properly
  const file = new File(['\uFEFF' + csvText], normalizedFileName, {
    type: 'text/csv;charset=utf-8;',
  });

  // Trigger an automatic download when running in a browser context
  if (autoDownload && typeof window !== 'undefined') {
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();

    // Clean up DOM nodes and release the temporary object URL
    link.remove();
    URL.revokeObjectURL(url);
  }

  return file;
}