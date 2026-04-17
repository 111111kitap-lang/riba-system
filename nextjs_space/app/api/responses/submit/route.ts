import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { formType, userData, answers } = body;

    if (!formType || !userData || !answers) {
      return NextResponse.json(
        { message: 'Eksik veriler' },
        { status: 400 }
      );
    }

    // Validate answers
    const answerValues = Object.values(answers);
    const allAnswered = answerValues.length > 0 && answerValues.every((a) => a !== '' && a !== null);

    if (!allAnswered) {
      return NextResponse.json(
        { message: 'Tüm maddelere cevap vermelisiniz' },
        { status: 400 }
      );
    }

    // Create response record
    let response;

    if (formType === 'student') {
      response = await prisma.response.upsert({
        where: {
          studentId_formType: {
            studentId: userData.id,
            formType: 'student',
          },
        },
        update: {
          answers: answers as any,
          isValid: true,
          submittedAt: new Date(),
        },
        create: {
          studentId: userData.id,
          formType: 'student',
          answers: answers as any,
          isValid: true,
          submittedAt: new Date(),
        },
      });
    } else if (formType === 'teacher') {
      response = await prisma.response.upsert({
        where: {
          teacherId_formType: {
            teacherId: userData.id,
            formType: 'teacher',
          },
        },
        update: {
          answers: answers as any,
          isValid: true,
          submittedAt: new Date(),
        },
        create: {
          teacherId: userData.id,
          formType: 'teacher',
          answers: answers as any,
          isValid: true,
          submittedAt: new Date(),
        },
      });
    } else if (formType === 'parent') {
      // Find or create parent
      let parent = await prisma.parent.findFirst({
        where: {
          childSchoolNumber: userData.childSchoolNumber,
          childClassName: userData.childClassName,
        },
      });

      if (!parent) {
        parent = await prisma.parent.create({
          data: {
            fullName: userData.name || 'Veli',
            childSchoolNumber: userData.childSchoolNumber,
            childClassName: userData.childClassName,
          },
        });
      }

      response = await prisma.response.upsert({
        where: {
          parentId_formType: {
            parentId: parent.id,
            formType: 'parent',
          },
        },
        update: {
          answers: answers as any,
          isValid: true,
          submittedAt: new Date(),
        },
        create: {
          parentId: parent.id,
          formType: 'parent',
          answers: answers as any,
          isValid: true,
          submittedAt: new Date(),
        },
      });
    }

    return NextResponse.json(
      { success: true, message: 'Anket başarıyla gönderildi', responseId: response?.id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error submitting response:', error);
    return NextResponse.json(
      { message: 'Anket gönderme sırasında hata oluştu' },
      { status: 500 }
    );
  }
}
