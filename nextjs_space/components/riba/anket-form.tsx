'use client';

import { useState, useEffect } from 'react';
import { Send, AlertCircle, CheckCircle } from 'lucide-react';
import { FORM_ITEM_COUNTS } from '@/lib/utils';

interface AnketFormProps {
  userData: any;
  onSubmitSuccess: () => void;
  onLogout: () => void;
}

interface FormItem {
  id: string;
  itemNumber: number;
  textA: string;
  textB: string;
  guidanceGoal: string;
}

export function AnketForm({ userData, onSubmitSuccess, onLogout }: AnketFormProps) {
  const [items, setItems] = useState<FormItem[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<{itemNum: number; message: string} | null>(null);

  const formType = userData.type;
  const itemCount = FORM_ITEM_COUNTS[formType as keyof typeof FORM_ITEM_COUNTS];
  const allAnswered = Object.keys(answers).length === itemCount && Object.values(answers).every(Boolean);

  useEffect(() => {
    // Fetch form items
    const fetchItems = async () => {
      try {
        const res = await fetch(`/api/form-items?formType=${formType}`);
        const data = await res.json();
        setItems(data.sort((a: FormItem, b: FormItem) => a.itemNumber - b.itemNumber));
      } catch (err) {
        setError('Form maddeleri yüklenemedi');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [formType]);

  const handleAnswer = (itemNumber: number, selection: 'A' | 'B') => {
    setValidationError(null);
    setAnswers((prev) => {
      const key = itemNumber;
      const current = prev[key];
      
      // Toggle selection
      if (current === selection) {
        const { [key]: _, ...rest } = prev;
        return rest;
      } else {
        return { ...prev, [key]: selection };
      }
    });
  };

  const handleSubmit = async () => {
    if (!allAnswered) {
      setError('Tüm maddelere cevap vermelisiniz');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/responses/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType,
          userData,
          answers,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        setError(errorData.message || 'Anket gönderme başarısız oldu');
        return;
      }

      setSubmitted(true);
      setTimeout(() => onSubmitSuccess(), 2000);
    } catch (err) {
      setError('Anket gönderilirken hata oluştu');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-slate-600 border-t-indigo-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-300">Form yüklenıyor...</p>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-4">
        <div className="max-w-md w-full text-center">
          <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/50">
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Başarılı!</h2>
          <p className="text-slate-300 mb-4">
            Anketiniz başarıyla gönderildi. Çok teşekkür ederiz!
          </p>
          <div className="animate-pulse text-slate-400 text-sm">
            Sayfaya yönlendiriliyorsunuz...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Hoş geldin, <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">{userData.name}</span>
            </h1>
            <p className="text-slate-400">
              Lütfen tüm maddeleri çok dikkatli olarak okuyunuz ve her maddede sadece bir seçeneği işaretleyiniz.
            </p>
          </div>
          <button
            onClick={onLogout}
            className="px-6 py-2 rounded-lg bg-slate-800/50 border border-white/10 text-slate-300 hover:text-white hover:border-slate-600 transition-colors"
          >
            Çıkış Yap
          </button>
        </div>

        {/* Error Messages */}
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {validationError && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <p>Madde {validationError.itemNum}: {validationError.message}</p>
          </div>
        )}

        {/* Form Items */}
        <div className="space-y-6 mb-8">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10"
            >
              {/* Item Header */}
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-sm font-semibold text-indigo-400">Madde {item.itemNumber}</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/50 text-indigo-300">
                    {item.guidanceGoal}
                  </span>
                </div>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {/* Option A */}
                <button
                  onClick={() => handleAnswer(item.itemNumber, 'A')}
                  className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
                    answers[item.itemNumber] === 'A'
                      ? 'bg-indigo-500/20 border border-indigo-500/50 shadow-lg shadow-indigo-500/20'
                      : 'bg-slate-800/30 border border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        answers[item.itemNumber] === 'A'
                          ? 'bg-indigo-500 border-indigo-500'
                          : 'border-slate-500 hover:border-slate-400'
                      }`}
                    >
                      {answers[item.itemNumber] === 'A' && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className="text-white">{item.textA}</span>
                  </div>
                </button>

                {/* Option B */}
                <button
                  onClick={() => handleAnswer(item.itemNumber, 'B')}
                  className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
                    answers[item.itemNumber] === 'B'
                      ? 'bg-cyan-500/20 border border-cyan-500/50 shadow-lg shadow-cyan-500/20'
                      : 'bg-slate-800/30 border border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        answers[item.itemNumber] === 'B'
                          ? 'bg-cyan-500 border-cyan-500'
                          : 'border-slate-500 hover:border-slate-400'
                      }`}
                    >
                      {answers[item.itemNumber] === 'B' && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className="text-white">{item.textB}</span>
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mb-8 p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-slate-300">İlerleme</span>
            <span className="text-sm font-semibold text-indigo-400">
              {Object.keys(answers).length} / {itemCount}
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 transition-all duration-300"
              style={{
                width: `${(Object.keys(answers).length / itemCount) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex gap-4">
          <button
            onClick={handleSubmit}
            disabled={!allAnswered || submitting}
            className={`flex-1 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
              allAnswered && !submitting
                ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white hover:from-indigo-600 hover:to-cyan-600 hover:shadow-lg hover:shadow-indigo-500/30'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            {submitting ? (
              <>
                <div className="w-5 h-5 border-2 border-slate-500 border-t-white rounded-full animate-spin"></div>
                Gönderiliyor...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Gönder
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
