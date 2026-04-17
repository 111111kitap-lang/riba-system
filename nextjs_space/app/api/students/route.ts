import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const students = await prisma.student.findMany({
      select: {
        id: true,
        schoolNumber: true,
        fullName: true,
        gender: true,
        className: true,
        classGrade: true,
        classLetter: true,
      },
      orderBy: [
        { className: 'asc' },
        { schoolNumber: 'asc' },
      ],
    });

    return NextResponse.json(students);
  } catch (error) {
    console.error('Error fetching students:', error);
    return NextResponse.json(
      { error: 'Öğrenci verileri alınamadı' },
      { status: 500 }
    );
  }
}
