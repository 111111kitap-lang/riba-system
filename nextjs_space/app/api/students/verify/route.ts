export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { className, schoolNumber } = body || {};

    if (!className || !schoolNumber) {
      return NextResponse.json(
        { error: 'Sınıf ve okul numarası zorunludur' },
        { status: 400 }
      );
    }

    const cleanSchoolNumber = String(schoolNumber).trim();
    const numericSchoolNumber = parseInt(cleanSchoolNumber, 10);

    if (isNaN(numericSchoolNumber)) {
      return NextResponse.json(
        { error: 'Geçersiz okul numarası' },
        { status: 400 }
      );
    }

    const student = await prisma.student.findFirst({
      where: {
        schoolNumber: numericSchoolNumber,
        className: className,
      },
      select: {
        id: true,
        schoolNumber: true,
        fullName: true,
        className: true,
        classGrade: true,
        classLetter: true,
      },
    });

    if (!student) {
      return NextResponse.json(
        { error: 'Bu sınıfta bu okul numarasına ait bir öğrenci bulunamadı. Lütfen bilgilerinizi kontrol ediniz.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ student });
  } catch (error) {
    console.error('Student verify error:', error);
    return NextResponse.json(
      { error: 'Sunucu hatası oluştu' },
      { status: 500 }
    );
  }
}
