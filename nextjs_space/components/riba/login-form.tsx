'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  Users,
  BookOpen,
  AlertCircle,
  Loader2,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { CLASSES_LIST } from '@/lib/utils';

interface LoginFormProps {
  onLoginSuccess: (userData: any) => void;
  preSelectedRole?: 'student' | 'teacher' | 'parent';
  isLoading?: boolean;
}

export default function LoginForm({
  onLoginSuccess,
  preSelectedRole,
  isLoading = false,
}: LoginFormProps) {
  const [selectedRole, setSelectedRole] = useState<
    'student' | 'teacher' | 'parent' | null
  >(preSelectedRole || null);

  // Student state
  const [studentClass, setStudentClass] = useState('');
  const [studentNumber, setStudentNumber] = useState('');

  // Teacher state
  const [teacherName, setTeacherName] = useState('');

  // Parent state
  const [parentName, setParentName] = useState('');
  const [parentChildNo, setParentChildNo] = useState('');
  const [parentChildClass, setParentChildClass] = useState('');

  // Shared
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const resetForm = () => {
    setStudentClass('');
    setStudentNumber('');
    setTeacherName('');
    setParentName('');
    setParentChildNo('');
    setParentChildClass('');
    setError('');
  };

  const goBack = () => {
    resetForm();
    setSelectedRole(null);
  };

  // Student: verify by class + school number
  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!studentClass) {
      setError('Lütfen sınıfınızı seçiniz');
      return;
    }
    if (!studentNumber.trim()) {
      setError('Lütfen okul numaranızı giriniz');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/students/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          className: studentClass,
          schoolNumber: studentNumber.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || 'Giriş başarısız');
        return;
      }

      const s = data.student;
      onLoginSuccess({
        type: 'student',
        schoolNumber: String(s.schoolNumber),
        name: s.fullName,
        className: s.className,
        id: s.id,
      });
    } catch (err) {
      setError('Sunucuya ulaşılamıyor. Lütfen tekrar deneyin.');
    } finally {
      setSubmitting(false);
    }
  };

  // Teacher: verify by full name
  const handleTeacherLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!teacherName.trim()) {
      setError('Lütfen ad-soyadınızı giriniz');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/teachers/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: teacherName.trim() }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || 'Giriş başarısız');
        return;
      }

      const t = data.teacher;
      onLoginSuccess({
        type: 'teacher',
        name: t.fullName,
        id: t.id,
      });
    } catch (err) {
      setError('Sunucuya ulaşılamıyor. Lütfen tekrar deneyin.');
    } finally {
      setSubmitting(false);
    }
  };

  // Parent: verify child exists via student verify endpoint
  const handleParentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!parentName.trim()) {
      setError('Lütfen ad-soyadınızı giriniz');
      return;
    }
    if (!parentChildClass) {
      setError("Lütfen çocuğunuzun sınıfını seçiniz");
      return;
    }
    if (!parentChildNo.trim()) {
      setError("Lütfen çocuğunuzun okul numarasını giriniz");
      return;
    }

    setSubmitting(true);
    try {
      // Verify that this child exists in the given class
      const res = await fetch('/api/students/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          className: parentChildClass,
          schoolNumber: parentChildNo.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(
          data?.error ||
            'Bu sınıfta bu okul numarasına ait bir öğrenci bulunamadı.'
        );
        return;
      }

      onLoginSuccess({
        type: 'parent',
        name: parentName.trim(),
        childSchoolNumber: String(data.student.schoolNumber),
        childClassName: data.student.className,
        childName: data.student.fullName,
      });
    } catch (err) {
      setError('Sunucuya ulaşılamıyor. Lütfen tekrar deneyin.');
    } finally {
      setSubmitting(false);
    }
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
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              RİBA Sistemi
            </h1>
            <p className="text-slate-300 text-lg">
              Rehberlik İhtiyacı Belirleme Anketi
            </p>
            <p className="text-slate-400 mt-2">
              Bozyaka Şehit Fethi Bey Anadolu Lisesi
            </p>
          </div>

          {/* Role Cards */}
          <div className="grid md:grid-cols-3 gap-6">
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
                <p className="text-slate-400 text-sm mb-4">
                  Sınıf ve okul numaranızla giriş yapın
                </p>
                <div className="flex items-center justify-center gap-2 text-indigo-400 group-hover:translate-x-1 transition">
                  <span className="text-sm font-semibold">Giriş Yap</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>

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
                <p className="text-slate-400 text-sm mb-4">
                  Çocuğunuzun bilgileriyle giriş yapın
                </p>
                <div className="flex items-center justify-center gap-2 text-cyan-400 group-hover:translate-x-1 transition">
                  <span className="text-sm font-semibold">Giriş Yap</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>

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
                <p className="text-slate-400 text-sm mb-4">
                  Ad-Soyadınızla giriş yapın
                </p>
                <div className="flex items-center justify-center gap-2 text-purple-400 group-hover:translate-x-1 transition">
                  <span className="text-sm font-semibold">Giriş Yap</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          </div>

          {/* Admin link */}
          <div className="mt-10 text-center">
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full backdrop-blur-md bg-white/5 border border-white/10 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 text-sm font-medium transition"
            >
              <ShieldCheck className="w-4 h-4" />
              Yönetici Girişi
            </Link>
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
              {!preSelectedRole && (
                <button
                  onClick={goBack}
                  className="text-slate-400 hover:text-white text-sm mb-4"
                >
                  ← Geri Dön
                </button>
              )}
              <h2 className="text-2xl font-bold text-white mb-2">Öğrenci Girişi</h2>
              <p className="text-slate-400">
                Sınıfınızı seçin ve okul numaranızı giriniz
              </p>
            </div>

            {error && (
              <div className="mb-4 p-4 rounded-lg bg-red-500/20 border border-red-500/50 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleStudentLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Sınıfınız
                </label>
                <select
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50 transition"
                >
                  <option value="" className="bg-slate-900">
                    Sınıf Seçiniz
                  </option>
                  {CLASSES_LIST.map((cls) => (
                    <option key={cls} value={cls} className="bg-slate-900">
                      {cls}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Okul Numaranız
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={studentNumber}
                  onChange={(e) => setStudentNumber(e.target.value)}
                  placeholder="Örn. 1234"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-indigo-600 text-white font-semibold hover:from-indigo-600 hover:to-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Kontrol ediliyor...
                  </>
                ) : (
                  'Giriş Yap'
                )}
              </button>
            </form>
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
              {!preSelectedRole && (
                <button
                  onClick={goBack}
                  className="text-slate-400 hover:text-white text-sm mb-4"
                >
                  ← Geri Dön
                </button>
              )}
              <h2 className="text-2xl font-bold text-white mb-2">Veli Girişi</h2>
              <p className="text-slate-400">
                Çocuğunuzun bilgilerini girerek giriş yapın
              </p>
            </div>

            {error && (
              <div className="mb-4 p-4 rounded-lg bg-red-500/20 border border-red-500/50 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleParentLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Ad-Soyadınız
                </label>
                <input
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Ad Soyad"
                  autoComplete="name"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/50 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Çocuğunuzun Sınıfı
                </label>
                <select
                  value={parentChildClass}
                  onChange={(e) => setParentChildClass(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-cyan-500/50 transition"
                >
                  <option value="" className="bg-slate-900">
                    Sınıf Seçiniz
                  </option>
                  {CLASSES_LIST.map((cls) => (
                    <option key={cls} value={cls} className="bg-slate-900">
                      {cls}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Çocuğunuzun Okul Numarası
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={parentChildNo}
                  onChange={(e) => setParentChildNo(e.target.value)}
                  placeholder="Örn. 1234"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/50 transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold hover:from-cyan-600 hover:to-cyan-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Kontrol ediliyor...
                  </>
                ) : (
                  'Giriş Yap'
                )}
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
              {!preSelectedRole && (
                <button
                  onClick={goBack}
                  className="text-slate-400 hover:text-white text-sm mb-4"
                >
                  ← Geri Dön
                </button>
              )}
              <h2 className="text-2xl font-bold text-white mb-2">Öğretmen Girişi</h2>
              <p className="text-slate-400">Ad-Soyadınızı giriniz</p>
            </div>

            {error && (
              <div className="mb-4 p-4 rounded-lg bg-red-500/20 border border-red-500/50 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleTeacherLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Ad-Soyadınız
                </label>
                <input
                  type="text"
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  placeholder="Örn. Ahmet Yılmaz"
                  autoComplete="name"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500/50 transition"
                />
                <p className="text-xs text-slate-500 mt-2">
                  Ad ve soyadınızı listedeki gibi yazmaya dikkat ediniz.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold hover:from-purple-600 hover:to-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Kontrol ediliyor...
                  </>
                ) : (
                  'Giriş Yap'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
