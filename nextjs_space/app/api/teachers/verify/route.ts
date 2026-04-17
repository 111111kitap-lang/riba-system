export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Normalize a name: trim, collapse whitespace, lowercase (with Turkish support)
function normalizeName(name: string): string {
  return name
    .trim()
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('tr-TR');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName } = body || {};

    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      return NextResponse.json(
        { error: 'Ad-Soyad zorunludur' },
        { status: 400 }
      );
    }

    const normalizedInput = normalizeName(fullName);

    // Fetch all teachers and match case-insensitively using Turkish locale
    const teachers = await prisma.teacher.findMany({
      select: { id: true, fullName: true, subject: true, role: true },
    });

    const match = teachers.find(
      (t) => normalizeName(t.fullName) === normalizedInput
    );

    if (!match) {
      return NextResponse.json(
        {
          error:
            'Bu ad-soyada sahip bir öğretmen bulunamadı. Lütfen ad-soyadınızı listedeki gibi yazınız.',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ teacher: match });
  } catch (error) {
    console.error('Teacher verify error:', error);
    return NextResponse.json(
      { error: 'Sunucu hatası oluştu' },
      { status: 500 }
    );
  }
}
