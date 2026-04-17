import prisma from './prisma';
import { CLASSES_LIST } from './utils';

export interface AspCalculationResult {
  itemNumber: number;
  formType: string;
  guidanceGoal: string;
  frequency: number;
  totalResponses: number;
  asp: number;
  zScore: number;
  rank: number;
}

export interface AspStats {
  classFilter: string;
  results: AspCalculationResult[];
  categoryStats: Record<string, { categoryName: string; averageAsp: number; count: number }>;
}

// Get total counts for students, teachers, and parents
const getTotalCounts = async (classFilter?: string) => {
  const studentQuery = classFilter && classFilter !== 'all'
    ? { className: classFilter }
    : undefined;

  const studentCount = await prisma.student.count(studentQuery ? { where: studentQuery } : undefined);
  const teacherCount = await prisma.teacher.count();
  const parentCount = await prisma.parent.count();

  return { studentCount, teacherCount, parentCount };
};

// Get response counts by item
const getResponsesByItem = async (classFilter?: string) => {
  const responses = await prisma.response.findMany({
    where: { isValid: true },
    select: {
      id: true,
      formType: true,
      answers: true,
      student: { select: { className: true } },
      teacher: true,
      parent: true,
    },
  });

  // Filter by class if needed
  const filteredResponses = classFilter && classFilter !== 'all'
    ? responses.filter(r => {
        if (r.formType === 'student' && r.student?.className !== classFilter) return false;
        return true;
      })
    : responses;

  // Parse answers and count selections per item
  const itemCounts: Record<number, { a: number; b: number; total: number }> = {};

  filteredResponses.forEach(response => {
    const answers = response.answers as Record<string, string>;
    Object.entries(answers).forEach(([itemNum, selection]) => {
      const itemNo = parseInt(itemNum);
      if (!itemCounts[itemNo]) {
        itemCounts[itemNo] = { a: 0, b: 0, total: 0 };
      }
      if (selection === 'A' || selection === 'a') {
        itemCounts[itemNo].a++;
      } else if (selection === 'B' || selection === 'b') {
        itemCounts[itemNo].b++;
      }
      itemCounts[itemNo].total++;
    });
  });

  return itemCounts;
};

// Calculate ASP scores
const calculateAspScores = (
  itemCounts: Record<number, { a: number; b: number; total: number }>,
  totalResponses: number
) => {
  const aspScores: Record<number, number> = {};

  Object.entries(itemCounts).forEach(([itemNum, counts]) => {
    // ASP = (Selected Count / Total Responses) * 100
    // Using 'A' selection as the positive indicator
    const asp = totalResponses > 0 ? (counts.a / totalResponses) * 100 : 0;
    aspScores[parseInt(itemNum)] = asp;
  });

  return aspScores;
};

// Calculate Z-scores
const calculateZScores = (aspScores: Record<number, number>) => {
  const scores = Object.values(aspScores);
  const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
  const variance = scores.reduce((sum, score) => sum + Math.pow(score - mean, 2), 0) / scores.length;
  const stdDev = Math.sqrt(variance);

  const zScores: Record<number, number> = {};
  Object.entries(aspScores).forEach(([itemNum, asp]) => {
    zScores[parseInt(itemNum)] = stdDev > 0 ? (asp - mean) / stdDev : 0;
  });

  return zScores;
};

// Calculate ranks
const calculateRanks = (aspScores: Record<number, number>) => {
  const scores = Object.entries(aspScores)
    .map(([itemNum, asp]) => ({ itemNum: parseInt(itemNum), asp }))
    .sort((a, b) => b.asp - a.asp);

  const ranks: Record<number, number> = {};
  scores.forEach((score, index) => {
    ranks[score.itemNum] = index + 1;
  });

  return ranks;
};

export async function calculateAspStatistics(classFilter?: string): Promise<AspStats> {
  try {
    // Get total counts
    const totals = await getTotalCounts(classFilter);
    const totalResponses = totals.studentCount + totals.teacherCount + totals.parentCount;

    // Get response counts by item
    const itemCounts = await getResponsesByItem(classFilter);

    // Get form items for metadata
    const formItems = await prisma.formItem.findMany();

    // Calculate ASP scores
    const aspScores = calculateAspScores(itemCounts, totalResponses);
    const zScores = calculateZScores(aspScores);
    const ranks = calculateRanks(aspScores);

    // Build results
    const results: AspCalculationResult[] = formItems.map(item => {
      const itemNum = item.itemNumber;
      return {
        itemNumber: itemNum,
        formType: item.formType,
        guidanceGoal: item.guidanceGoal,
        frequency: itemCounts[itemNum]?.total || 0,
        totalResponses,
        asp: Math.round((aspScores[itemNum] || 0) * 100) / 100,
        zScore: Math.round((zScores[itemNum] || 0) * 100) / 100,
        rank: ranks[itemNum] || 0,
      };
    });

    // Calculate category statistics
    const categoryStats: Record<string, { categoryName: string; averageAsp: number; count: number }> = {};
    results.forEach(result => {
      if (!categoryStats[result.guidanceGoal]) {
        categoryStats[result.guidanceGoal] = {
          categoryName: result.guidanceGoal,
          averageAsp: 0,
          count: 0,
        };
      }
      categoryStats[result.guidanceGoal].averageAsp += result.asp;
      categoryStats[result.guidanceGoal].count += 1;
    });

    // Calculate averages
    Object.keys(categoryStats).forEach(key => {
      categoryStats[key].averageAsp = 
        Math.round((categoryStats[key].averageAsp / categoryStats[key].count) * 100) / 100;
    });

    return {
      classFilter: classFilter || 'all',
      results: results.sort((a, b) => a.itemNumber - b.itemNumber),
      categoryStats,
    };
  } catch (error) {
    console.error('ASP calculation error:', error);
    throw error;
  }
}
