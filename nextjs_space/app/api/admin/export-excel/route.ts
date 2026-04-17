import { NextRequest, NextResponse } from 'next/server';
import { calculateAspStatistics } from '@/lib/asp-calculations';
import { generateExcelFromAspStats, generateExcelFileName } from '@/lib/excel-generator';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const classFilter = searchParams.get('classFilter') || 'all';

    // Calculate statistics
    const stats = await calculateAspStatistics(classFilter);

    // Generate Excel
    const excelBuffer = generateExcelFromAspStats(stats);
    const fileName = generateExcelFileName(classFilter);

    // Return file
    return new NextResponse(excelBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${fileName}"`,
      },
    });
  } catch (error) {
    console.error('Export Excel error:', error);
    return NextResponse.json(
      { error: 'Excel üretim hatası' },
      { status: 500 }
    );
  }
}
