import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('\n╔════════════════════════════════════╗');
  console.log('║  RİBA GERÇEK VERİ SEEDİNG BAŞLIYOR  ║');
  console.log('╚════════════════════════════════════╝\n');

  // Load real data from JSON files
  const studentsDataPath = path.join(process.cwd(), 'data', 'students.json');
  const teachersDataPath = path.join(process.cwd(), 'data', 'teachers.json');

  const studentsData: Record<string, Array<{
    schoolNumber: string;
    fullName: string;
    gender: string;
    className: string;
    classGrade: number;
    classLetter: string;
  }>> = JSON.parse(fs.readFileSync(studentsDataPath, 'utf-8'));

  // Helper: Clean name (remove extra spaces)
  const cleanName = (name: string) => name.replace(/\s+/g, ' ').trim();

  const teachersData: Array<{
    fullName: string;
    role: string;
    subject: string;
  }> = JSON.parse(fs.readFileSync(teachersDataPath, 'utf-8'));

  // 1. Clear old test data (students, teachers, parents, responses)
  console.log('🗑️  Eski test verisi temizleniyor...');
  await prisma.response.deleteMany({});
  await prisma.student.deleteMany({});
  await prisma.teacher.deleteMany({});
  await prisma.parent.deleteMany({});
  console.log('   ✅ Test verisi temizlendi.\n');

  // 2. Insert real students
  console.log('👨‍🎓 Gerçek öğrenciler ekleniyor...');
  let totalStudents = 0;
  for (const [className, students] of Object.entries(studentsData)) {
    for (const student of students) {
      const schoolNo = parseInt(student.schoolNumber, 10);
      if (isNaN(schoolNo)) continue;
      await prisma.student.upsert({
        where: { schoolNumber: schoolNo },
        update: {
          fullName: cleanName(student.fullName),
          gender: student.gender,
          className: student.className,
          classGrade: student.classGrade,
          classLetter: student.classLetter,
        },
        create: {
          schoolNumber: schoolNo,
          fullName: cleanName(student.fullName),
          gender: student.gender,
          className: student.className,
          classGrade: student.classGrade,
          classLetter: student.classLetter,
        },
      });
      totalStudents++;
    }
    console.log(`   ✅ ${className}: ${students.length} öğrenci`);
  }
  console.log(`\n   📊 TOPLAM: ${totalStudents} öğrenci eklendi.\n`);

  // 3. Insert real teachers
  console.log('👨‍🏫 Gerçek öğretmenler ekleniyor...');
  for (const teacher of teachersData) {
    await prisma.teacher.upsert({
      where: { fullName: teacher.fullName },
      update: {
        subject: teacher.subject,
        role: teacher.role,
      },
      create: {
        fullName: teacher.fullName,
        subject: teacher.subject,
        role: teacher.role,
      },
    });
  }
  console.log(`   ✅ ${teachersData.length} öğretmen eklendi.\n`);

  // 4. Verify counts
  const studentCount = await prisma.student.count();
  const teacherCount = await prisma.teacher.count();
  const classCount = await prisma.student.findMany({
    select: { className: true },
    distinct: ['className'],
  });

  console.log('┌─────────────────────────────────────┐');
  console.log('│  SEED SONUÇLARI                       │');
  console.log('├─────────────────────────────────────┤');
  console.log(`│  Öğrenci Sayısı:    ${studentCount.toString().padStart(4)}              │`);
  console.log(`│  Öğretmen Sayısı:   ${teacherCount.toString().padStart(4)}              │`);
  console.log(`│  Sınıf Sayısı:      ${classCount.length.toString().padStart(4)}              │`);
  console.log('└─────────────────────────────────────┘');
  console.log('\n✅ GERÇEK VERİ SEED BAŞARIYLA TAMAMLANDI!\n');
}

main()
  .catch((e) => {
    console.error('❌ Seed hatası:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
