'use client';

import { useState, useEffect } from 'react';
import { Lock, Users, BookOpen, AlertCircle, Loader2, ChevronRight } from 'lucide-react';

interface LoginFormProps {
  onLoginSuccess: (userData: any) => void;
  preSelectedRole?: 'student' | 'teacher' | 'parent';
  isLoading?: boolean;
}

interface Student {
  id: string;
  schoolNumber: string;
  fullName: string;
  className: string;
}

interface Teacher {
  id: string;
  fullName: string;
}

export default function LoginForm({
  onLoginSuccess,
  preSelectedRole,
  isLoading = false,
}: LoginFormProps) {
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher' | 'parent' | null>(
    preSelectedRole || null
  );
  const [students, setStudents] = useState<Student[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [parentChildNo, setParentChildNo] = useState('');
  const [parentChildClass, setParentChildClass] = useState('');
  const [parentName, setParentName] = useState('');
  const [teacherSearch, setTeacherSearch] = useState('');
  const [filteredTeachers, setFilteredTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const CLASSES_LIST = [
    '9-A', '9-B', '9-C', '9-D', '9-E', '9-F', '9-G', '9-H',
    '10-A', '10-B', '10-C', '10-D', '10-E', '10-F', '10-G', '10-H', '10-K',
    '11-A', '11-B', '11-C', '11-D', '11-E',
    '12-A', '12-B', '12-C', '12-D', '12-E', '12-F', '12-G',
  ];

  // Fetch students on mount
  useEffect(() => {
    if (selectedRole === 'student') {
      setLoading(true);
      fetch('/api/students')
        .then(res => res.json())
        .then(data => {
          setStudents(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [selectedRole]);

  // Fetch teachers on mount
  useEffect(() => {
    if (selectedRole === 'teacher') {
      setLoading(true);
      fetch('/api/teachers')
        .then(res => res.json())
        .then(data => {
          setTeachers(data);
          setFilteredTeachers(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [selectedRole]);

  // Filter students by class
  useEffect(() => {
    if (selectedClass) {
      const filtered = students.filter(s => s.className === selectedClass);
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents([]);
    }
    setSearchQuery('');
  }, [selectedClass, students]);

  // Filter students by search
  useEffect(() => {
    if (searchQuery) {
      const filtered = filteredStudents.filter(s =>
        s.schoolNumber.includes(searchQuery) ||
        s.fullName.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredStudents(filtered);
    }
  }, [searchQuery]);

  // Filter teachers by search
  useEffect(() => {
    if (teacherSearch) {
      const filtered = teachers.filter(t =>
        t.fullName.toLowerCase().includes(teacherSearch.toLowerCase())
      );
      setFilteredTeachers(filtered);
    } else {
      setFilteredTeachers(teachers);
    }
  }, [teacherSearch, teachers]);

  const handleStudentLogin = (student: Student) => {
    onLoginSuccess({
      type: 'student',
      schoolNumber: student.schoolNumber,
      name: student.fullName,
      className: student.className,
      id: student.id,
    });
  };

  const handleTeacherLogin = (teacher: Teacher) => {
    onLoginSuccess({
      type: 'teacher',
      name: teacher.fullName,
      id: teacher.id,
    });
  };

  const handleParentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName || !parentChildNo || !parentChildClass) {
      setError('Lütfen tüm alanları doldurunuz');
      return;
    }

    onLoginSuccess({
      type: 'parent',
      name: parentName,
      childSchoolNumber: parentChildNo,
      childClassName: parentChildClass,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-400 mx-auto mb-4" />
          <p className="text-slate-300">Kontrol ediliyor...</p>
        </div>
      </div>
    );
  }

  // Role selection view
  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">RİBA Sistemi</h1>
            <p className="text-slate-300 text-lg">Rehberlik İhtiyacı Belirleme Anketi</p>
            <p className="text-slate-400 mt-2">Bozyaka Şehit Fethi Bey Anadolu Lisesi</p>
          </div>

          {/* Role Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Student Card */}
            <button
              onClick={() => setSelectedRole('student')}
              className="group relative backdrop-blur-md bg-white/5 border border-white/10 hover:border-indigo-500/50 rounded-2xl p-8 transition transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-indigo-500/0 group-hover:from-indigo-500/10 group-hover:to-indigo-500/5 rounded-2xl transition" />
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Öğrenci</h3>
                <p className="text-slate-400 text-sm mb-4">Anketinizi doldurmak için giriş yapın</p>
                <div className="flex items-center justify-center gap-2 text-indigo-400 group-hover:translate-x-1 transition">
                  <span className="text-sm font-semibold">Giriş Yap</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>

            {/* Parent Card */}
            <button
              onClick={() => setSelectedRole('parent')}
              className="group relative backdrop-blur-md bg-white/5 border border-white/10 hover:border-cyan-500/50 rounded-2xl p-8 transition transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/10 group-hover:to-cyan-500/5 rounded-2xl transition" />
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Veli</h3>
                <p className="text-slate-400 text-sm mb-4">Çocuğunuz hakkında anket doldurun</p>
                <div className="flex items-center justify-center gap-2 text-cyan-400 group-hover:translate-x-1 transition">
                  <span className="text-sm font-semibold">Giriş Yap</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>

            {/* Teacher Card */}
            <button
              onClick={() => setSelectedRole('teacher')}
              className="group relative backdrop-blur-md bg-white/5 border border-white/10 hover:border-purple-500/50 rounded-2xl p-8 transition transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:to-purple-500/5 rounded-2xl transition" />
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-500/50 flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Öğretmen</h3>
                <p className="text-slate-400 text-sm mb-4">Anketinizi doldurmak için giriş yapın</p>
                <div className="flex items-center justify-center gap-2 text-purple-400 group-hover:translate-x-1 transition">
                  <span className="text-sm font-semibold">Giriş Yap</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Student Login Form
  if (selectedRole === 'student') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
            <div className="mb-8">
              <button
                onClick={() => setSelectedRole(null)}
                className="text-slate-400 hover:text-white text-sm mb-4"
              >
                ← Geri Dön
              </button>
              <h2 className="text-2xl font-bold text-white mb-2">Öğrenci Giriş</h2>
              <p className="text-slate-400">Sınıfınızı seçip listenizden giriş yapın</p>
            </div>

            <div className="space-y-4">
              {/* Class Selection */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Sınıfınız</label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50 transition"
                >
                  <option value="">Sınıf Seçiniz</option>
                  {CLASSES_LIST.map(cls => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>

              {/* Student Search */}
              {selectedClass && (
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">Okul No / Ad-Soyad</label>
                  <input
                    type="text"
                    placeholder="Arayın..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 transition mb-2"
                  />

                  {/* Student List */}
                  <div className="max-h-64 overflow-y-auto space-y-2">
                    {filteredStudents.length > 0 ? (
                      filteredStudents.map(student => (
                        <button
                          key={student.id}
                          onClick={() => handleStudentLogin(student)}
                          className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-indigo-500/20 border border-white/10 hover:border-indigo-500/50 text-white transition"
                        >
                          <div className="font-medium">{student.fullName}</div>
                          <div className="text-xs text-slate-400">No: {student.schoolNumber}</div>
                        </button>
                      ))
                    ) : selectedClass ? (
                      <div className="text-center py-4 text-slate-400">Sonuç bulunamadı</div>
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Parent Login Form
  if (selectedRole === 'parent') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
            <div className="mb-8">
              <button
                onClick={() => setSelectedRole(null)}
                className="text-slate-400 hover:text-white text-sm mb-4"
              >
                ← Geri Dön
              </button>
              <h2 className="text-2xl font-bold text-white mb-2">Veli Giriş</h2>
              <p className="text-slate-400">Çocuğunuzun bilgilerini girerek giriş yapın</p>
            </div>

            {error && (
              <div className="mb-4 p-4 rounded-lg bg-red-500/20 border border-red-500/50 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleParentLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Ad-Soyadınız</label>
                <input
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Ad Soyad"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/50 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Çocuğunuzun Okul Numarası</label>
                <input
                  type="text"
                  value={parentChildNo}
                  onChange={(e) => setParentChildNo(e.target.value)}
                  placeholder="Okul No"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/50 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Çocuğunuzun Sınıfı</label>
                <select
                  value={parentChildClass}
                  onChange={(e) => setParentChildClass(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-cyan-500/50 transition"
                >
                  <option value="">Sınıf Seçiniz</option>
                  {CLASSES_LIST.map(cls => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold hover:from-cyan-600 hover:to-cyan-700 transition"
              >
                Giriş Yap
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Teacher Login Form
  if (selectedRole === 'teacher') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
            <div className="mb-8">
              <button
                onClick={() => setSelectedRole(null)}
                className="text-slate-400 hover:text-white text-sm mb-4"
              >
                ← Geri Dön
              </button>
              <h2 className="text-2xl font-bold text-white mb-2">Öğretmen Giriş</h2>
              <p className="text-slate-400">Ad-soyadınızla giriş yapın</p>
            </div>

            <div>
              <input
                type="text"
                placeholder="Arayın..."
                value={teacherSearch}
                onChange={(e) => setTeacherSearch(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500/50 transition mb-4"
              />

              {/* Teacher List */}
              <div className="max-h-96 overflow-y-auto space-y-2">
                {filteredTeachers.length > 0 ? (
                  filteredTeachers.map(teacher => (
                    <button
                      key={teacher.id}
                      onClick={() => handleTeacherLogin(teacher)}
                      className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/50 text-white transition"
                    >
                      <div className="font-medium">{teacher.fullName}</div>
                    </button>
                  ))
                ) : (
                  <div className="text-center py-4 text-slate-400">Sonuç bulunamadı</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
