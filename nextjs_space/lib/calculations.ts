'use strict';

// Participation threshold calculation
export function calculateParticipationThreshold() {
  // Total students per class from data_schema.json
  const classData = {
    '9-A': 26, '9-B': 24, '9-C': 26, '9-D': 26, '9-E': 26, '9-F': 26, '9-G': 26, '9-H': 26,
    '10-A': 31, '10-B': 32, '10-C': 30, '10-D': 31, '10-E': 31, '10-F': 31, '10-G': 30,
  };

  const totalStudents = Object.values(classData).reduce((sum, count) => sum + count, 0);
  const threshold = Math.ceil(totalStudents * 0.3); // 30% threshold
  const totalTeachers = 67;
  const totalParents = totalStudents; // Assume one parent per student

  return {
    totalStudents,
    totalTeachers,
    totalParents,
    studentThreshold: Math.ceil(totalStudents * 0.3),
    teacherThreshold: Math.ceil(totalTeachers * 0.3),
    parentThreshold: Math.ceil(totalParents * 0.3),
  };
}

// Check if participation is sufficient (30% for each group)
export function isParticipationSufficient(
  studentCount: number,
  teacherCount: number,
  parentCount: number
): boolean {
  const thresholds = calculateParticipationThreshold();

  return (
    studentCount >= thresholds.studentThreshold &&
    teacherCount >= thresholds.teacherThreshold &&
    parentCount >= thresholds.parentThreshold
  );
}

// Calculate participation percentage
export function calculateParticipationPercentage(
  count: number,
  total: number
): number {
  if (total === 0) return 0;
  return Math.round((count / total) * 100);
}

// Validate form responses (check for double selections)
export function validateFormAnswers(
  answers: Record<string, string[]>
): { isValid: boolean; error?: string } {
  for (const [itemNum, selections] of Object.entries(answers)) {
    if (Array.isArray(selections) && selections.length > 1) {
      return {
        isValid: false,
        error: `Madde ${itemNum}: Yalnızca bir seçeneği işaretleyiniz!`,
      };
    }
  }
  return { isValid: true };
}
