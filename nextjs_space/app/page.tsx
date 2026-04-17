'use client';

import Link from 'next/link';
import {
  ShieldCheck,
  GraduationCap,
  Users,
  BookOpen,
  Info,
  ArrowRight,
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex w-20 h-20 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 items-center justify-center mb-5 backdrop-blur-md">
            <ShieldCheck className="w-10 h-10 text-indigo-300" />
          </div>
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

        {/* Info Card */}
        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl mb-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center flex-shrink-0">
              <Info className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">
                Anket Erişimi Hakkında
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Anketler yalnızca <span className="text-amber-300 font-semibold">yöneticinin paylaştığı özel linkler</span> üzerinden doldurulabilir.
                Her kullanıcı sadece <span className="text-amber-300 font-semibold">kendi rolüne ait link</span> ile sisteme giriş yapar; başka birinin yerine form doldurulamaz.
              </p>
            </div>
          </div>

          {/* Role list */}
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-indigo-300" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Öğrenci</p>
                <p className="text-slate-400 text-xs">Sınıf + Okul No</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                <Users className="w-5 h-5 text-cyan-300" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Veli</p>
                <p className="text-slate-400 text-xs">Çocuk Sınıf + No</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-purple-300" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Öğretmen</p>
                <p className="text-slate-400 text-xs">Ad - Soyad</p>
              </div>
            </div>
          </div>
        </div>

        {/* Admin login CTA */}
        <div className="backdrop-blur-md bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 rounded-2xl p-6 md:p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Yönetici misiniz?
              </h3>
              <p className="text-slate-300 text-sm">
                Anket sonuçlarını görüntülemek, sınıf bazında analiz almak ve öğrenci/veli/öğretmen formlarına özel linkleri paylaşmak için yönetici panelinize giriş yapın.
              </p>
            </div>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 text-white font-semibold hover:from-indigo-600 hover:to-indigo-700 transition shadow-lg whitespace-nowrap"
            >
              <ShieldCheck className="w-5 h-5" />
              Yönetici Girişi
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <p className="text-center text-slate-500 text-xs mt-8">
          © 2026 RİBA Kurumsal Otomasyon Sistemi
        </p>
      </div>
    </div>
  );
}
