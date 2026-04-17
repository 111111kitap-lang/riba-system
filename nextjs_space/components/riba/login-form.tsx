'use client';

import { useState } from 'react';
import { prisma } from '@/lib/prisma';
import { ChevronRight, AlertCircle, Users, User, BookOpen } from 'lucide-react';

interface LoginFormProps {
  onLoginSuccess: (userData: any) => void;
}

export function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher' | 'parent' | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [students, setStudents] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [filteredStudents, setFilteredStudents] = useState<any[]>([]);
  const [studentSearch, setStudentSearch] = useState('');
  const [teacherSearch, setTeacherSearch] = useState('');
  const [childSchoolNumber, setChildSchoolNumber] = useState('');
  const [childClassName, setChildClassName] = useState('');

  // Fetch data on role selection
  const handleRoleSelect = async (role: 'student' | 'teacher' | 'parent') => {
    setSelectedRole(role);
    setError('');
    setLoading(true);

    try {
      if (role === 'student') {
        const res = await fetch('/api/students');
        const data = await res.json();
        setStudents(data);
      } else if (role === 'teacher') {
        const res = await fetch('/api/teachers');
        const data = await res.json();
        setTeachers(data);
      }
    } catch (err) {
      setError('Veri yüklenirken hata oluştu');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClassSelect = (className: string) => {
    setSelectedClass(className);
    const classStudents = students.filter((s) => s.className === className);
    setFilteredStudents(classStudents);
    setStudentSearch('');
  };

  const handleStudentLogin = (student: any) => {
    onLoginSuccess({
      type: 'student',
      id: student.id,
      name: student.fullName,
      schoolNumber: student.schoolNumber,
      className: student.className,
    });
  };

  const handleTeacherLogin = (teacher: any) => {
    onLoginSuccess({
      type: 'teacher',
      id: teacher.id,
      name: teacher.fullName,
      subject: teacher.subject,
    });
  };

  const handleParentLogin = async () => {
    if (!childSchoolNumber || !childClassName) {
      setError('İlkemli alanları doldurunuz');
      return;
    }
    onLoginSuccess({
      type: 'parent',
      childSchoolNumber: parseInt(childSchoolNumber),
      childClassName,
      name: `Veli (Sn: ${childSchoolNumber})`,
    });
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-4">
        <div className="w-full max-w-2xl">
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              RİBA Sistemi
            </h1>
            <p className="text-slate-300 text-lg">
              Rehberlik İhtiyacı Belirleme Anketi
            </p>
            <p className="text-slate-400 text-sm mt-2">
              Bozyaka Şehit Fethi Bey Anadolu Lisesi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Student Card */}
            <button
              onClick={() => handleRoleSelect('student')}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-indigo-500/50 backdrop-blur-md hover:from-indigo-500/10 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/20"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/0 to-indigo-500/0 group-hover:from-indigo-500/5 group-hover:to-indigo-500/5 transition-all duration-300"></div>
              <div className="relative">
                <BookOpen className="w-12 h-12 text-indigo-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold text-white mb-2">Öğrenci</h3>
                <p className="text-slate-400 text-sm mb-6">
                  Anketinizi doldurmak için giriş yapın
                </p>
                <div className="flex items-center gap-2 text-indigo-400 group-hover:gap-3 transition-all duration-300">
                  <span>Giriş Yap</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>

            {/* Parent Card */}
            <button
              onClick={() => handleRoleSelect('parent')}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-cyan-500/50 backdrop-blur-md hover:from-cyan-500/10 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-cyan-500/5 transition-all duration-300"></div>
              <div className="relative">
                <Users className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold text-white mb-2">Veli</h3>
                <p className="text-slate-400 text-sm mb-6">
                  Anketinizi doldurmak için giriş yapın
                </p>
                <div className="flex items-center gap-2 text-cyan-400 group-hover:gap-3 transition-all duration-300">
                  <span>Giriş Yap</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>

            {/* Teacher Card */}
            <button
              onClick={() => handleRoleSelect('teacher')}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-purple-500/50 backdrop-blur-md hover:from-purple-500/10 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/5 group-hover:to-purple-500/5 transition-all duration-300"></div>
              <div className="relative">
                <User className="w-12 h-12 text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold text-white mb-2">Öğretmen</h3>
                <p className="text-slate-400 text-sm mb-6">
                  Anketinizi doldurmak için giriş yapın
                </p>
                <div className="flex items-center gap-2 text-purple-400 group-hover:gap-3 transition-all duration-300">
                  <span>Giriş Yap</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Student Login
  if (selectedRole === 'student') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-4">
        <div className="w-full max-w-2xl">
          <button
            onClick={() => setSelectedRole(null)}
            className="mb-6 text-slate-400 hover:text-white transition-colors flex items-center gap-2"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Geri Dön
          </button>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-md">
            <h2 className="text-2xl font-bold text-white mb-6">Sınıf Seçiniz</h2>

            {!selectedClass ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['9-A', '9-B', '9-C', '9-D', '9-E', '9-F', '9-G', '9-H', '10-A', '10-B', '10-C', '10-D', '10-E', '10-F', '10-G'].map(
                  (className) => (
                    <button
                      key={className}
                      onClick={() => handleClassSelect(className)}
                      className="p-4 rounded-lg bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/10 text-white font-semibold transition-all duration-300 hover:shadow-lg"
                    >
                      {className}
                    </button>
                  )
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={() => {
                    setSelectedClass('');
                    setStudentSearch('');
                  }}
                  className="mb-6 text-slate-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  Sınıf Seçişine Dön
                </button>

                <h3 className="text-lg font-semibold text-white mb-4">Sınıf: {selectedClass}</h3>
                <input
                  type="text"
                  placeholder="Okul No veya Ad-Soyad ara..."
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  className="w-full mb-4 px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
                />

                <div className="max-h-96 overflow-y-auto space-y-2">
                  {filteredStudents
                    .filter(
                      (s) =>
                        s.fullName.toLowerCase().includes(studentSearch.toLowerCase()) ||
                        s.schoolNumber.toString().includes(studentSearch)
                    )
                    .map((student) => (
                      <button
                        key={student.id}
                        onClick={() => handleStudentLogin(student)}
                        className="w-full text-left p-4 rounded-lg bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/10 text-white transition-all duration-300 hover:shadow-lg"
                      >
                        <div className="font-semibold">{student.fullName}</div>
                        <div className="text-sm text-slate-400">Okul No: {student.schoolNumber}</div>
                      </button>
                    ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Teacher Login
  if (selectedRole === 'teacher') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-4">
        <div className="w-full max-w-2xl">
          <button
            onClick={() => setSelectedRole(null)}
            className="mb-6 text-slate-400 hover:text-white transition-colors flex items-center gap-2"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Geri Dön
          </button>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-md">
            <h2 className="text-2xl font-bold text-white mb-6">Öğretmen Seçiniz</h2>

            {error && (
              <div className="mb-4 p-4 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                {error}
              </div>
            )}

            <input
              type="text"
              placeholder="Ad-Soyadınız ara..."
              value={teacherSearch}
              onChange={(e) => setTeacherSearch(e.target.value)}
              className="w-full mb-4 px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 transition-colors"
            />

            <div className="max-h-96 overflow-y-auto space-y-2">
              {teachers
                .filter((t) => t.fullName.toLowerCase().includes(teacherSearch.toLowerCase()))
                .map((teacher) => (
                  <button
                    key={teacher.id}
                    onClick={() => handleTeacherLogin(teacher)}
                    className="w-full text-left p-4 rounded-lg bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 text-white transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="font-semibold">{teacher.fullName}</div>
                    <div className="text-sm text-slate-400">{teacher.subject} - {teacher.role}</div>
                  </button>
                ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Parent Login
  if (selectedRole === 'parent') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-4">
        <div className="w-full max-w-2xl">
          <button
            onClick={() => setSelectedRole(null)}
            className="mb-6 text-slate-400 hover:text-white transition-colors flex items-center gap-2"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Geri Dön
          </button>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-md">
            <h2 className="text-2xl font-bold text-white mb-6">Veli Girişi</h2>

            {error && (
              <div className="mb-4 p-4 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                {error}
              </div>
            )}

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Çocuğun Sınıfı
                </label>
                <select
                  value={childClassName}
                  onChange={(e) => setChildClassName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                >
                  <option value="">Seçiniz...</option>
                  {['9-A', '9-B', '9-C', '9-D', '9-E', '9-F', '9-G', '9-H', '10-A', '10-B', '10-C', '10-D', '10-E', '10-F', '10-G'].map(
                    (c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Çocuğun Okul Numarası
                </label>
                <input
                  type="number"
                  value={childSchoolNumber}
                  onChange={(e) => setChildSchoolNumber(e.target.value)}
                  placeholder="Okul numarası girin"
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
              </div>
            </div>

            <button
              onClick={handleParentLogin}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30"
            >
              Giriş Yap
            </button>
          </div>
        </div>
      </div>
    );
  }
}
