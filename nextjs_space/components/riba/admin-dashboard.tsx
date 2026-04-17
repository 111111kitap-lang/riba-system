'use client';

import { useState, useEffect } from 'react';
import { LogOut, Download, BarChart3, Loader2, Copy, Check, Share2 } from 'lucide-react';
import { CLASSES_LIST } from '@/lib/utils';
import { AspStats } from '@/lib/asp-calculations';

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [classFilter, setClassFilter] = useState('all');
  const [stats, setStats] = useState<AspStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [exporting, setExporting] = useState(false);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const [siteUrl, setSiteUrl] = useState('');

  // Get site URL
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setSiteUrl(window.location.origin);
    }
  }, []);

  // Fetch ASP statistics
  const fetchStats = async (filter: string) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/admin/calculate-asp?classFilter=${filter}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Veri çekme hatası');
      }

      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchStats('all');
  }, []);

  // Handle class filter change
  const handleFilterChange = (newFilter: string) => {
    setClassFilter(newFilter);
    fetchStats(newFilter);
  };

  // Handle Excel export
  const handleExport = async () => {
    setExporting(true);
    try {
      const response = await fetch(`/api/admin/export-excel?classFilter=${classFilter}`);
      if (!response.ok) throw new Error('Export hatası');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `RIBA-Sonuc-${classFilter}-${new Date().toISOString().split('T')[0]}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      alert('Export başarısız');
      console.error(err);
    } finally {
      setExporting(false);
    }
  };

  // Copy link to clipboard
  const copyLink = (link: string) => {
    navigator.clipboard.writeText(link);
    setCopiedLink(link);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  const formLinks = [
    {
      title: 'Öğrenci Formu',
      description: 'Öğrencilere bu linki gönderin',
      link: `${siteUrl}/form/ogrenci`,
      color: 'indigo',
      icon: '📚',
    },
    {
      title: 'Veli Formu',
      description: 'Velilere bu linki gönderin',
      link: `${siteUrl}/form/veli`,
      color: 'cyan',
      icon: '👨‍👩‍👧',
    },
    {
      title: 'Öğretmen Formu',
      description: 'Öğretmenlere bu linki gönderin',
      link: `${siteUrl}/form/ogretmen`,
      color: 'purple',
      icon: '👨‍🏫',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      {/* Header */}
      <header className="backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-indigo-400" />
            <div>
              <h1 className="text-2xl font-bold text-white">Admin Paneli</h1>
              <p className="text-sm text-slate-400">RİBA Analiz Sistemi</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-300 transition"
          >
            <LogOut className="w-4 h-4" />
            Çıkış Yap
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Form Links Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Share2 className="w-6 h-6 text-green-400" />
            <h2 className="text-2xl font-bold text-white">Form Linklerini Paylaş</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {formLinks.map((form, idx) => {
              const colorClass = form.color;
              const borderColor = colorClass === 'indigo' ? 'border-indigo-500/50' : colorClass === 'cyan' ? 'border-cyan-500/50' : 'border-purple-500/50';
              const bgHover = colorClass === 'indigo' ? 'hover:bg-indigo-500/10' : colorClass === 'cyan' ? 'hover:bg-cyan-500/10' : 'hover:bg-purple-500/10';
              const textColor = colorClass === 'indigo' ? 'text-indigo-400' : colorClass === 'cyan' ? 'text-cyan-400' : 'text-purple-400';

              return (
                <div
                  key={idx}
                  className={`backdrop-blur-md bg-white/5 border ${borderColor} rounded-xl p-6 hover:shadow-xl transition`}
                >
                  <div className="text-4xl mb-4">{form.icon}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{form.title}</h3>
                  <p className="text-sm text-slate-400 mb-4">{form.description}</p>

                  {/* Link Display */}
                  <div className={`bg-white/5 border border-white/10 rounded-lg p-3 mb-4 break-all`}>
                    <p className="text-xs text-slate-300">{form.link}</p>
                  </div>

                  {/* Copy Button */}
                  <button
                    onClick={() => copyLink(form.link)}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg ${bgHover} border ${borderColor} ${textColor} font-semibold transition`}
                  >
                    {copiedLink === form.link ? (
                      <>
                        <Check className="w-4 h-4" />
                        Kopyalandı!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Linki Kopyala
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mb-12" />

        {/* Analytics Section */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="w-full sm:w-auto">
            <label className="block text-sm font-medium text-slate-200 mb-2">Sınıf Seçimi</label>
            <select
              value={classFilter}
              onChange={(e) => handleFilterChange(e.target.value)}
              className="w-full sm:w-48 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50 transition"
            >
              <option value="all">Okul Genel</option>
              {CLASSES_LIST.map(cls => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleExport}
            disabled={exporting || loading}
            className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {exporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                İndiriliyor...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Excel İndir
              </>
            )}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-200">
            {error}
          </div>
        )}

        {/* Stats Loading */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-400 mx-auto mb-4" />
              <p className="text-slate-300">Veriler yükleniyor...</p>
            </div>
          </div>
        )}

        {/* Results Table */}
        {stats && !loading && (
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-white/10 border-b border-white/10">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">Madde No</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">Rehberlik Hedefi</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-200">F (Frekans)</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-200">ASP</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-200">Z-Puan</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-200">Rank</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.results.map((result) => (
                    <tr
                      key={result.itemNumber}
                      className="border-b border-white/5 hover:bg-white/5 transition"
                    >
                      <td className="px-6 py-4 text-sm text-white font-semibold">{result.itemNumber}</td>
                      <td className="px-6 py-4 text-sm text-slate-300">{result.guidanceGoal}</td>
                      <td className="px-6 py-4 text-sm text-slate-300 text-center">{result.frequency}</td>
                      <td className="px-6 py-4 text-sm text-indigo-300 text-center font-semibold">
                        {result.asp.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-300 text-center">{result.zScore.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm text-white text-center">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-500/30 border border-indigo-500/50">
                          {result.rank}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Category Statistics */}
        {stats && !loading && Object.keys(stats.categoryStats).length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold text-white mb-4">Kategori Ortalamaları</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(stats.categoryStats).map(([key, value]) => (
                <div key={key} className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
                  <h3 className="text-sm font-semibold text-slate-200 mb-3">{value.categoryName}</h3>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-slate-400">Ortalama ASP</p>
                      <p className="text-2xl font-bold text-indigo-400">{value.averageAsp.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Madde Sayısı</p>
                      <p className="text-lg font-semibold text-slate-200">{value.count}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
