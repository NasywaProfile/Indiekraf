export interface ChartRow {
  label: string;
  value: number;
}

/** Angka gaya Indonesia: titik untuk ribuan, koma untuk desimal. "1.234,5" -> 1234.5 */
function parseNumber(text: string): number {
  let t = text.replace(/[^\d.,-]/g, '');
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}

/** Satu baris satu angka: "Jawa Timur; 1.234" atau dua kolom yang ditempel dari Excel. */
export function parseRows(text: string): { rows: ChartRow[]; badLine: number | null } {
  const rows: ChartRow[] = [];
  const lines = (text ?? '').split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const match = lines[i].match(/^(.*)[;\t](.*)$/);
    const value = match ? parseNumber(match[2]) : NaN;
    if (!match || !match[1].trim() || Number.isNaN(value)) return { rows, badLine: i + 1 };
    rows.push({ label: match[1].trim(), value });
  }
  return { rows, badLine: null };
}

export const rowsToText = (rows: ChartRow[] | null) =>
  (rows || []).map(r => `${r.label}; ${String(r.value).replace('.', ',')}`).join('\n');
