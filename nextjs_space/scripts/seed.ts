import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const GUIDANCE_GOALS = [
  { num: 1, name: 'Atılganlık' },
  { num: 2, name: 'Verimli Ders Çalışma Teknikleri / Öz Düzenlemeli Öğrenme' },
  { num: 3, name: 'Stresle Baş Etme Becerileri' },
  { num: 4, name: 'Karar Verme Becerisi' },
  { num: 5, name: 'Psikolojik Sağlamlık' },
  { num: 6, name: 'Sınır Koyma' },
  { num: 7, name: 'Meslek ile İlgi, Değer, Yetenek ve Kişisel Özellik İlişkisi' },
  { num: 8, name: 'Okula ve Çevreye Uyum / Okul Kuralları' },
  { num: 9, name: 'İletişim Becerileri' },
  { num: 10, name: 'Teknoloji Bağımlılığı' },
  { num: 11, name: 'Yardım Arama Becerileri' },
  { num: 12, name: 'Rehberlik Servisi Bilgisi' },
  { num: 13, name: 'Çatışma Çözme Becerileri' },
  { num: 14, name: 'Sağlıklı Yaşam Becerileri' },
  { num: 15, name: 'İlgi Keşfetme' },
  { num: 16, name: 'Özgüven Geliştirme' },
  { num: 17, name: 'Okul Etkinlikleri / Sınav Kaygısı' },
  { num: 18, name: 'Zorbalık Koruması / Duygu Düzenleme' },
  { num: 19, name: 'Okula Devam İsteği / Alan-Dal Seçimi' },
  { num: 20, name: 'Duygusal Düzenleme / Farklılıklara Saygı' },
];

const STUDENT_NAMES_MALE = [
  'Aras Süleyman', 'Çağan', 'Emre', 'Fatih', 'Gökhan', 'Hasan', 'İbrahim', 'Jale', 'Kadir', 'Levent',
  'Mehmet', 'Neşet', 'Osman', 'Pınar', 'Ramazan', 'Serkan', 'Tarık', 'Uğur', 'Veli', 'Yasin',
  'Zeki', 'Ali', 'Bülent', 'Cem', 'Deniz', 'Erkan', 'Fuat', 'Gül', 'Hakkı', 'İsmail'
];

const STUDENT_NAMES_FEMALE = [
  'Arife Nur', 'Azra', 'Büşra', 'Ceylin', 'Dilşah', 'Ece', 'Fatma', 'Gamze', 'Hande', 'İlkay',
  'Jale', 'Kader', 'Leyla', 'Mine', 'Nazik', 'Özlem', 'Pınar', 'Rüya', 'Suna', 'Tuğba',
  'Ulviye', 'Vasfiye', 'Wajda', 'Xenia', 'Yenifer', 'Zerrin', 'Ayşe', 'Beril', 'Cem', 'Defne'
];

const SURNAMES = [
  'Kuşçu', 'Günenç', 'Keskin', 'Kartal', 'Kaya', 'Dönmez', 'Yılmaz', 'Aydın', 'Türk', 'Süz',
  'Öztürk', 'Çelik', 'Şahin', 'Demir', 'Kara', 'Yıldız', 'Taş', 'Tunç', 'Tan', 'Tel',
  'Sönmez', 'Sarıoğlu', 'Saçıkız', 'Sağlık', 'Şirin', 'Şenkaya', 'Selim', 'Semih', 'Seğmen', 'Senan'
];

const TEACHER_NAMES = [
  { fullName: 'İlknur Kurt', subject: 'Rehberlik', role: 'Rehberlik' },
  { fullName: 'İlknur Kurt', subject: 'Rehberlik', role: 'Rehberlik' },
  { fullName: 'Ahmet Yılmaz', subject: 'Matematik', role: 'Öğretmen' },
  { fullName: 'Ayşe Demir', subject: 'Türk Dili ve Edebiyatı', role: 'Öğretmen' },
  { fullName: 'Mehmet Şahin', subject: 'İngilizce', role: 'Öğretmen' },
  { fullName: 'Fatma Kaya', subject: 'Fizik', role: 'Öğretmen' },
  { fullName: 'Hasan Öztürk', subject: 'Kimya', role: 'Öğretmen' },
  { fullName: 'Gül Bayrak', subject: 'Biyoloji', role: 'Öğretmen' },
  { fullName: 'Emre Çelik', subject: 'Tarih', role: 'Öğretmen' },
  { fullName: 'Seda Polat', subject: 'Coğrafya', role: 'Öğretmen' },
  { fullName: 'Orhan Aslan', subject: 'Müdür', role: 'Müdür' },
  { fullName: 'Nilüfer Erken', subject: 'Müdür Yardımcısı', role: 'Müdür Yardımcısı' },
];

const CLASSES = [
  { grade: 9, letter: 'A' },
  { grade: 9, letter: 'B' },
  { grade: 9, letter: 'C' },
  { grade: 9, letter: 'D' },
  { grade: 9, letter: 'E' },
  { grade: 9, letter: 'F' },
  { grade: 9, letter: 'G' },
  { grade: 9, letter: 'H' },
  { grade: 10, letter: 'A' },
  { grade: 10, letter: 'B' },
  { grade: 10, letter: 'C' },
  { grade: 10, letter: 'D' },
  { grade: 10, letter: 'E' },
  { grade: 10, letter: 'F' },
  { grade: 10, letter: 'G' },
];

function generateStudents(): any[] {
  const students: any[] = [];
  let schoolNumber = 100;

  CLASSES.forEach(({ grade, letter }) => {
    const className = `${grade}-${letter}`;
    // Determine student count based on actual data from data_schema.json
    let studentCount = 26; // Default
    if (grade === 9 && letter === 'B') studentCount = 24;
    if (grade === 10 && letter === 'C') studentCount = 30;
    if (grade === 10 && letter === 'G') studentCount = 30;

    for (let i = 0; i < studentCount; i++) {
      const isFemale = Math.random() > 0.4;
      const firstNames = isFemale ? STUDENT_NAMES_FEMALE : STUDENT_NAMES_MALE;
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const surname = SURNAMES[Math.floor(Math.random() * SURNAMES.length)];

      students.push({
        schoolNumber: schoolNumber++,
        fullName: `${firstName} ${surname}`,
        gender: isFemale ? 'Kız' : 'Erkek',
        className: className,
        classGrade: grade,
        classLetter: letter,
      });
    }
  });

  return students;
}

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data (safe for development)

  // Seed teachers
  console.log('👨‍🏫 Seeding teachers...');
  const uniqueTeachers = Array.from(
    new Map(TEACHER_NAMES.map((t) => [t.fullName, t])).values()
  );

  for (const teacher of uniqueTeachers) {
    await prisma.teacher.upsert({
      where: { fullName: teacher.fullName },
      update: {},
      create: {
        fullName: teacher.fullName,
        subject: teacher.subject,
        role: teacher.role,
      },
    });
  }

  // Seed students
  console.log('👨‍🎓 Seeding students...');
  const students = generateStudents();
  for (const student of students) {
    await prisma.student.create({
      data: student,
    });
  }

  // Seed form items (madde)
  console.log('📋 Seeding form items...');

  // Student form items (20)
  const studentFormItems = [
    { num: 1, goal: 'Atılganlık', textA: 'Sosyal etkinliklere katılmaktan çekinirim', textB: 'Sosyal etkinliklere aktif olarak katılırım' },
    { num: 2, goal: 'Verimli Ders Çalışma Teknikleri / Öz Düzenlemeli Öğrenme', textA: 'Planlamadan ders çalışırım', textB: 'Planlı ve sistematik ders çalışırım' },
    { num: 3, goal: 'Stresle Baş Etme Becerileri', textA: 'Stresli durumlarda kaygılı hissederim', textB: 'Stresli durumlarda sakin kalırım' },
    { num: 4, goal: 'Karar Verme Becerisi', textA: 'Kararlarımı alırken tereddüt yaşarım', textB: 'Kararlarımı güvenle ve hızlı alırım' },
    { num: 5, goal: 'Psikolojik Sağlamlık', textA: 'Başarısızlık beni çok olumsuz etkiler', textB: 'Başarısızlıklardan ders çıkarıp devam ederim' },
    { num: 6, goal: 'Sınır Koyma', textA: 'Başkalarının isteklerine karşı koyamam', textB: 'Gerekli olduğunda başkalarına hayır diyebilirim' },
    { num: 7, goal: 'Meslek ile İlgi, Değer, Yetenek ve Kişisel Özellik İlişkisi', textA: 'Meslek seçiminde kararsızım', textB: 'Kendi yeteneklerime uygun meslek düşünüyorum' },
    { num: 8, goal: 'Okula ve Çevreye Uyum / Okul Kuralları', textA: 'Okul kurallarına uyamakta zorluk çekerim', textB: 'Okul kurallarına başsız sorulmaksızın uyarım' },
    { num: 9, goal: 'İletişim Becerileri', textA: 'Başkalarıyla iletişim kurmakta zorluk çekerim', textB: 'Rahatça insanlarla iletişim kurabilirim' },
    { num: 10, goal: 'Teknoloji Bağımlılığı', textA: 'Teknoloji cihazlarını çok fazla kullanırım', textB: 'Teknoloji kullanımımı dengeli yönetirim' },
    { num: 11, goal: 'Yardım Arama Becerileri', textA: 'Sorunlarımı kendim çözmek isterim', textB: 'Gerekli olduğunda yardım istemekte tereddüt etmem' },
    { num: 12, goal: 'Rehberlik Servisi Bilgisi', textA: 'Rehberlik servisi hakkında az bilgim var', textB: 'Rehberlik servisi hakkında yeterli bilgim var' },
    { num: 13, goal: 'Çatışma Çözme Becerileri', textA: 'Anlaşmazlıklara olumsuz tepki veririm', textB: 'Anlaşmazlıkları huzurlu şekilde çözerim' },
    { num: 14, goal: 'Sağlıklı Yaşam Becerileri', textA: 'Sağlığıma yeterince dikkat etmem', textB: 'Sağlıklı bir yaşam tarzı sürdürüyorum' },
    { num: 15, goal: 'İlgi Keşfetme', textA: 'Kendi ilgilerim hakkında belirsizim', textB: 'Kendi ilgilerim çok net şekilde biliyorum' },
    { num: 16, goal: 'Özgüven Geliştirme', textA: 'Kendi yeteneklerime güvenmem', textB: 'Kendi yeteneklerime güvenim oldukça yüksektir' },
    { num: 17, goal: 'Okul Etkinlikleri / Sınav Kaygısı', textA: 'Sınavlar beni çok strese sokar', textB: 'Sınavlara hazırlanırken sakin kalırım' },
    { num: 18, goal: 'Zorbalık Koruması / Duygu Düzenleme', textA: 'Kırıcı sözlerle kolayca üzülürüm', textB: 'Duygularımı iyi şekilde kontrol edebilirim' },
    { num: 19, goal: 'Okula Devam İsteği / Alan-Dal Seçimi', textA: 'Okula gitmekte isteksizim', textB: 'Okula gitmekten hoşlanırım' },
    { num: 20, goal: 'Duygusal Düzenleme / Farklılıklara Saygı', textA: 'Farklı düşünce ve yaşam tarzlarına saygısızım', textB: 'Farklı düşünce ve yaşam tarzlarına saygılıyım' },
  ];

  for (const item of studentFormItems) {
    await prisma.formItem.upsert({
      where: {
        formType_itemNumber: {
          formType: 'student',
          itemNumber: item.num,
        },
      },
      update: {},
      create: {
        itemNumber: item.num,
        formType: 'student',
        textA: item.textA,
        textB: item.textB,
        guidanceGoal: item.goal,
        guidanceNum: GUIDANCE_GOALS.find((g) => g.name === item.goal)?.num || item.num,
      },
    });
  }

  // Teacher form items (19 - same as parent but without item 20)
  const teacherFormItems = studentFormItems.slice(0, 19);
  for (const item of teacherFormItems) {
    await prisma.formItem.upsert({
      where: {
        formType_itemNumber: {
          formType: 'teacher',
          itemNumber: item.num,
        },
      },
      update: {},
      create: {
        itemNumber: item.num,
        formType: 'teacher',
        textA: item.textA,
        textB: item.textB,
        guidanceGoal: item.goal,
        guidanceNum: GUIDANCE_GOALS.find((g) => g.name === item.goal)?.num || item.num,
      },
    });
  }

  // Parent form items (19 - same as teacher)
  for (const item of teacherFormItems) {
    await prisma.formItem.upsert({
      where: {
        formType_itemNumber: {
          formType: 'parent',
          itemNumber: item.num,
        },
      },
      update: {},
      create: {
        itemNumber: item.num,
        formType: 'parent',
        textA: item.textA,
        textB: item.textB,
        guidanceGoal: item.goal,
        guidanceNum: GUIDANCE_GOALS.find((g) => g.name === item.goal)?.num || item.num,
      },
    });
  }

  console.log('✅ Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
