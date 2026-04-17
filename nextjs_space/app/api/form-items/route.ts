import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const formType = request.nextUrl.searchParams.get('formType');

  if (!formType || !['student', 'teacher', 'parent'].includes(formType)) {
    return NextResponse.json(
      { error: 'Geçersiz form türü' },
      { status: 400 }
    );
  }

  try {
    const items = await prisma.formItem.findMany({
      where: { formType },
      orderBy: { itemNumber: 'asc' },
    });

    return NextResponse.json(items);
  } catch (error) {
    console.error('Error fetching form items:', error);
    return NextResponse.json(
      { error: 'Form maddeleri alınamadı' },
      { status: 500 }
    );
  }
}
