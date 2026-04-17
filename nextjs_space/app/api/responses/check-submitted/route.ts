import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { formType, userData } = await request.json();

    if (!formType || !userData) {
      return NextResponse.json(
        { error: 'Form type ve user data gereklidir' },
        { status: 400 }
      );
    }

    let submitted = false;

    // Check if response already exists
    if (formType === 'student') {
      const existing = await prisma.response.findFirst({
        where: {
          formType: 'student',
          student: { schoolNumber: userData.schoolNumber },
        },
      });
      submitted = !!existing;
    } else if (formType === 'teacher') {
      const existing = await prisma.response.findFirst({
        where: {
          formType: 'teacher',
          teacher: { fullName: userData.name },
        },
      });
      submitted = !!existing;
    } else if (formType === 'parent') {
      const existing = await prisma.response.findFirst({
        where: {
          formType: 'parent',
          parent: {
            childSchoolNumber: userData.childSchoolNumber,
            childClassName: userData.childClassName,
          },
        },
      });
      submitted = !!existing;
    }

    return NextResponse.json(
      {
        submitted,
        message: submitted ? 'Zaten bu formu doldurmuşsunuz' : 'Form doldurulabilir',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Check submitted error:', error);
    return NextResponse.json(
      { error: 'Kontrol hatası' },
      { status: 500 }
    );
  }
}
