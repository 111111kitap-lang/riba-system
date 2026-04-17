import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { calculateParticipationThreshold } from '@/lib/calculations';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const thresholds = calculateParticipationThreshold();

    // Get valid responses count by type
    const studentResponses = await prisma.response.count({
      where: {
        formType: 'student',
        isValid: true,
        submittedAt: { not: null },
      },
    });

    const teacherResponses = await prisma.response.count({
      where: {
        formType: 'teacher',
        isValid: true,
        submittedAt: { not: null },
      },
    });

    const parentResponses = await prisma.response.count({
      where: {
        formType: 'parent',
        isValid: true,
        submittedAt: { not: null },
      },
    });

    const studentPercentage = Math.round(
      (studentResponses / thresholds.totalStudents) * 100
    );
    const teacherPercentage = Math.round(
      (teacherResponses / thresholds.totalTeachers) * 100
    );
    const parentPercentage = Math.round(
      (parentResponses / thresholds.totalParents) * 100
    );

    const isStudentThresholdMet = studentResponses >= thresholds.studentThreshold;
    const isTeacherThresholdMet = teacherResponses >= thresholds.teacherThreshold;
    const isParentThresholdMet = parentResponses >= thresholds.parentThreshold;
    const allThresholdsMet = isStudentThresholdMet && isTeacherThresholdMet && isParentThresholdMet;

    return NextResponse.json({
      students: {
        responses: studentResponses,
        threshold: thresholds.studentThreshold,
        total: thresholds.totalStudents,
        percentage: studentPercentage,
        thresholdMet: isStudentThresholdMet,
      },
      teachers: {
        responses: teacherResponses,
        threshold: thresholds.teacherThreshold,
        total: thresholds.totalTeachers,
        percentage: teacherPercentage,
        thresholdMet: isTeacherThresholdMet,
      },
      parents: {
        responses: parentResponses,
        threshold: thresholds.parentThreshold,
        total: thresholds.totalParents,
        percentage: parentPercentage,
        thresholdMet: isParentThresholdMet,
      },
      allThresholdsMet,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error fetching response stats:', error);
    return NextResponse.json(
      { error: 'İstatistikler alınamadı' },
      { status: 500 }
    );
  }
}
