'use client';

import { useState, useEffect } from 'react';
import { BarChart3, Users, CheckCircle2, AlertCircle } from 'lucide-react';

interface DashboardProps {
  onStartForm: () => void;
  onLogout: () => void;
}

interface Stats {
  students: {
    responses: number;
    threshold: number;
    total: number;
    percentage: number;
    thresholdMet: boolean;
  };
  teachers: {
    responses: number;
    threshold: number;
    total: number;
    percentage: number;
    thresholdMet: boolean;
  };
  parents: {
    responses: number;
    threshold: number;
    total: number;
    percentage: number;
    thresholdMet: boolean;
  };
  allThresholdsMet: boolean;
}

export function Dashboard({ onStartForm, onLogout }: DashboardProps) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/responses/stats');
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 5000); // Refresh every 5 seconds

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-slate-600 border-t-indigo-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-300">İstatistikler yüklenıyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                RİBA Panosu
              </span>
            </h1>
            <p className="text-slate-400">Katılım durumunu izleyin ve sonuca erişin</p>
          </div>
          <button
            onClick={onLogout}
            className="px-6 py-2 rounded-lg bg-slate-800/50 border border-white/10 text-slate-300 hover:text-white hover:border-slate-600 transition-colors"
          >
            Çıkış Yap
          </button>
        </div>

        {/* Threshold Status Alert */}
        {!stats?.allThresholdsMet && (
          <div className="mb-8 p-6 rounded-xl bg-amber-500/10 border border-amber-500/50 flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-400 mb-2">Katılım Barajına Ulaşılmadı</h3>
              <p className="text-amber-300/80 text-sm">
                Sonuçları görüntülemek için tüm gruplardan en az %30 katılım gereklidir. Lütfen bekleyiniz veya anket doldurma işlemine katılınız.
              </p>
            </div>
          </div>
        )}

        {stats?.allThresholdsMet && (
          <div className="mb-8 p-6 rounded-xl bg-green-500/10 border border-green-500/50 flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-green-400 mb-2">Katılım Barajına Ulaşıldı!</h3>
              <p className="text-green-300/80 text-sm">
                Tüm gruplardan gerekli katılım sağlanmıştır. Sonuçlar hesaplanmaya hazırdır.
              </p>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Students Stats */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Öğrenciler</h3>
              <Users className="w-6 h-6 text-indigo-400" />
            </div>
            <div className="mb-4">
              <p className="text-4xl font-bold text-white mb-2">
                {stats?.students.responses}/{stats?.students.threshold}
              </p>
              <p className="text-sm text-slate-400">
                Toplam: {stats?.students.total} (Baraj: %30)
              </p>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
              <div
                className={`h-full transition-all duration-300 ${
                  stats?.students.thresholdMet
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                    : 'bg-gradient-to-r from-indigo-500 to-cyan-500'
                }`}
                style={{
                  width: `${Math.min(stats?.students.percentage || 0, 100)}%`,
                }}
              ></div>
            </div>
            <p className={`text-sm font-semibold ${
              stats?.students.thresholdMet ? 'text-green-400' : 'text-slate-300'
            }`}>
              %{stats?.students.percentage}
            </p>
          </div>

          {/* Teachers Stats */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Öğretmenler</h3>
              <Users className="w-6 h-6 text-purple-400" />
            </div>
            <div className="mb-4">
              <p className="text-4xl font-bold text-white mb-2">
                {stats?.teachers.responses}/{stats?.teachers.threshold}
              </p>
              <p className="text-sm text-slate-400">
                Toplam: {stats?.teachers.total} (Baraj: %30)
              </p>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
              <div
                className={`h-full transition-all duration-300 ${
                  stats?.teachers.thresholdMet
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                    : 'bg-gradient-to-r from-purple-500 to-pink-500'
                }`}
                style={{
                  width: `${Math.min(stats?.teachers.percentage || 0, 100)}%`,
                }}
              ></div>
            </div>
            <p className={`text-sm font-semibold ${
              stats?.teachers.thresholdMet ? 'text-green-400' : 'text-slate-300'
            }`}>
              %{stats?.teachers.percentage}
            </p>
          </div>

          {/* Parents Stats */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Veliler</h3>
              <Users className="w-6 h-6 text-cyan-400" />
            </div>
            <div className="mb-4">
              <p className="text-4xl font-bold text-white mb-2">
                {stats?.parents.responses}/{stats?.parents.threshold}
              </p>
              <p className="text-sm text-slate-400">
                Toplam: {stats?.parents.total} (Baraj: %30)
              </p>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
              <div
                className={`h-full transition-all duration-300 ${
                  stats?.parents.thresholdMet
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-500'
                }`}
                style={{
                  width: `${Math.min(stats?.parents.percentage || 0, 100)}%`,
                }}
              ></div>
            </div>
            <p className={`text-sm font-semibold ${
              stats?.parents.thresholdMet ? 'text-green-400' : 'text-slate-300'
            }`}>
              %{stats?.parents.percentage}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row gap-4">
          <button
            onClick={onStartForm}
            className="flex-1 py-4 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold hover:from-indigo-600 hover:to-cyan-600 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/30"
          >
            Anket Doldur
          </button>
          <button
            disabled={!stats?.allThresholdsMet}
            className={`flex-1 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
              stats?.allThresholdsMet
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 hover:shadow-lg hover:shadow-green-500/30'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            Sonuçları Göster
          </button>
        </div>
      </div>
    </div>
  );
}
