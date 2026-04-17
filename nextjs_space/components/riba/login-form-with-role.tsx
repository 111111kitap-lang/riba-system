'use client';

import { useState, useEffect } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';
import LoginForm from './login-form';

interface LoginFormWithRoleProps {
  preSelectedRole?: 'student' | 'teacher' | 'parent';
  onLoginSuccess: (userData: any) => void;
}

export default function LoginFormWithRole({
  preSelectedRole,
  onLoginSuccess,
}: LoginFormWithRoleProps) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If a role is pre-selected, pass it to LoginForm
  const handleLoginSuccess = async (userData: any) => {
    setLoading(true);
    setError('');

    try {
      // Check if user already submitted
      const checkResponse = await fetch('/api/responses/check-submitted', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: userData.type,
          userData: userData,
        }),
      });

      const checkData = await checkResponse.json();

      if (checkData.submitted) {
        setError('Zaten bu formu doldurmuşsunuz. Tekrar giriş yapamazsınız.');
        setLoading(false);
        return;
      }

      // All good, proceed with login
      onLoginSuccess(userData);
    } catch (err) {
      setError('Kontrol sırasında hata oluştu');
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div>
      {error && (
        <div className="fixed top-4 right-4 max-w-md backdrop-blur-md bg-red-500/20 border border-red-500/50 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-200 font-semibold">Hata</p>
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        </div>
      )}
      <LoginForm
        onLoginSuccess={handleLoginSuccess}
        preSelectedRole={preSelectedRole}
        isLoading={loading}
      />
    </div>
  );
}
