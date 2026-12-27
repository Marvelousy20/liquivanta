import type { ParsedTable } from "@/lib/types";

const MAX_FILE_BYTES = 2_000_000;
const MAX_ROWS = 5_000;

export function validateUpload(file: File) {
  const name = file.name.toLowerCase();
  if (!name.endsWith(".csv") && !name.endsWith(".txt")) {
    return "Upload a CSV export. Spreadsheet files should be saved as CSV first.";
  }
  if (file.size > MAX_FILE_BYTES) {
    return "This file is larger than 2 MB. Split the export and try again.";
  }
  if (file.size === 0) {
    return "The selected file is empty.";
  }
  return null;
}

export function parseCsv(text: string, fileName: string): ParsedTable {
  const rows: string[][] = [];
  let current = "";
  let row: string[] = [];
  let inQuotes = false;

  const pushCell = () => {
    row.push(current.trim());
    current = "";
  };

  const pushRow = () => {
    if (row.some((cell) => cell.length > 0)) rows.push(row);
    row = [];
  };

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (!inQuotes && (char === "," || char === "\t" || char === ";")) {
      pushCell();
      continue;
    }

    if (!inQuotes && (char === "\n" || char === "\r")) {
      if (char === "\r" && next === "\n") i += 1;
      pushCell();
      pushRow();
      if (rows.length > MAX_ROWS + 1) {
        throw new Error("This file has more than 5,000 rows. Split the export and try again.");
      }
      continue;
    }

    current += char;
  }

  if (current.length > 0 || row.length > 0) {
    pushCell();
    pushRow();
  }

  if (rows.length < 2) {
    throw new Error("The file needs a header row and at least one data row.");
  }

  const headers = rows[0].map((header, index) => header || `Column ${index + 1}`);
  return {
    headers,
    rows: rows.slice(1),
    fileName,
  };
}

export function guessMapping(headers: string[]) {
  const find = (...candidates: string[]) =>
    headers.find((header) => candidates.some((candidate) => header.toLowerCase().includes(candidate))) ?? "";

  return {
    date: find("date", "posted", "transaction date"),
    amount: find("amount", "value", "total"),
    currency: find("currency", "ccy"),
    direction: find("direction", "type", "debit", "credit"),
    category: find("category", "account"),
    counterparty: find("counterparty", "payee", "payer", "name", "description", "merchant"),
    reference: find("reference", "ref", "id", "invoice"),
    dueDate: find("due"),
    paymentStatus: find("status"),
    expectedSettlementDate: find("settlement", "expected"),
  };
}
