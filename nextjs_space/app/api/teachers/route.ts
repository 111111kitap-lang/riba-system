import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const teachers = await prisma.teacher.findMany({
      select: {
        id: true,
        fullName: true,
        subject: true,
        role: true,
      },
      orderBy: { fullName: 'asc' },
    });

    return NextResponse.json(teachers);
  } catch (error) {
    console.error('Error fetching teachers:', error);
    return NextResponse.json(
      { error: 'Öğretmen verileri alınamadı' },
      { status: 500 }
    );
  }
}
