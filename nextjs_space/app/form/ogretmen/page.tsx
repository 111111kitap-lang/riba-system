'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import LoginFormWithRole from '@/components/riba/login-form-with-role';
import { AnketForm } from '@/components/riba/anket-form';
import { Dashboard } from '@/components/riba/dashboard';

export default function OgretmenFormPage() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState<'login' | 'form' | 'dashboard'>('login');
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('userData');
    if (stored) {
      try {
        setUserData(JSON.parse(stored));
        setCurrentPage('dashboard');
      } catch (e) {
        setCurrentPage('login');
      }
    }
  }, []);

  const handleLoginSuccess = (data: any) => {
    setUserData(data);
    sessionStorage.setItem('userData', JSON.stringify(data));
    setCurrentPage('form');
  };

  const handleFormSubmit = () => {
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUserData(null);
    sessionStorage.removeItem('userData');
    setCurrentPage('login');
  };

  const handleStartForm = () => {
    setCurrentPage('form');
  };

  return (
    <>
      {currentPage === 'login' && (
        <LoginFormWithRole
          preSelectedRole="teacher"
          onLoginSuccess={handleLoginSuccess}
        />
      )}
      {currentPage === 'form' && userData && (
        <AnketForm
          userData={userData}
          onSubmitSuccess={handleFormSubmit}
          onLogout={handleLogout}
        />
      )}
      {currentPage === 'dashboard' && (
        <Dashboard onStartForm={handleStartForm} onLogout={handleLogout} />
      )}
    </>
  );
}
