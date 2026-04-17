const XLSX = require('xlsx');
import { AspCalculationResult, AspStats } from './asp-calculations';

interface ExcelRow {
  [key: string]: string | number | null;
}

export function generateExcelFromAspStats(stats: AspStats): Buffer {
  const wb = XLSX.utils.book_new();

  // Prepare data for Excel
  const dataRows: ExcelRow[] = [];

  // Header row
  dataRows.push({
    'Madde No': 'Madde No',
    'Rehberlik Hedefi': 'Rehberlik Hedefi',
    'F (Frekans)': 'F (Frekans)',
    'ASP': 'ASP',
    'Z-Puan': 'Z-Puan',
    'Rank': 'Rank',
  });

  // Data rows
  stats.results.forEach(result => {
    dataRows.push({
      'Madde No': result.itemNumber,
      'Rehberlik Hedefi': result.guidanceGoal,
      'F (Frekans)': result.frequency,
      'ASP': result.asp,
      'Z-Puan': result.zScore,
      'Rank': result.rank,
    });
  });

  // Category statistics
  dataRows.push({});
  dataRows.push({
    'Madde No': 'KATEGORİ ORTALAMALARI',
    'Rehberlik Hedefi': '',
    'F (Frekans)': '',
    'ASP': '',
    'Z-Puan': '',
    'Rank': '',
  });

  Object.entries(stats.categoryStats).forEach(([key, value]) => {
    dataRows.push({
      'Madde No': key,
      'Rehberlik Hedefi': value.categoryName,
      'F (Frekans)': value.count,
      'ASP': value.averageAsp,
      'Z-Puan': '',
      'Rank': '',
    });
  });

  // Create worksheet
  const ws = XLSX.utils.json_to_sheet(dataRows);

  // Set column widths
  ws['!cols'] = [
    { wch: 12 },   // Madde No
    { wch: 25 },   // Rehberlik Hedefi
    { wch: 15 },   // F (Frekans)
    { wch: 12 },   // ASP
    { wch: 12 },   // Z-Puan
    { wch: 10 },   // Rank
  ];

  XLSX.utils.book_append_sheet(wb, ws, 'RİBA Sonuçları');

  // Generate buffer
  const buffer = XLSX.write(wb, { bookType: 'xlsx', type: 'buffer' });
  return buffer;
}

export function generateExcelFileName(classFilter?: string): string {
  const date = new Date().toISOString().split('T')[0];
  const classStr = classFilter && classFilter !== 'all' ? `-${classFilter}` : '-Okul';
  return `RIBA-Sonuc${classStr}-${date}.xlsx`;
}