import { NextRequest, NextResponse } from 'next/server';
import { calculateAspStatistics } from '@/lib/asp-calculations';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const classFilter = searchParams.get('classFilter') || 'all';

    const stats = await calculateAspStatistics(classFilter);

    return NextResponse.json(stats, { status: 200 });
  } catch (error) {
    console.error('Calculate ASP error:', error);
    return NextResponse.json(
      { error: 'ASP hesaplama hatası' },
      { status: 500 }
    );
  }
}
