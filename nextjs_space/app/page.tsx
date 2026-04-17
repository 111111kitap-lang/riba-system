'use client';

import { useState, useEffect } from 'react';
import { LoginForm } from '@/components/riba/login-form';
import { AnketForm } from '@/components/riba/anket-form';
import { Dashboard } from '@/components/riba/dashboard';

type PageState = 'login' | 'form' | 'dashboard';

interface UserData {
  type: 'student' | 'teacher' | 'parent';
  id?: string;
  name?: string;
  schoolNumber?: number;
  className?: string;
  subject?: string;
  childSchoolNumber?: number;
  childClassName?: string;
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState<PageState>('login');
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('riba_user_data');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setUserData(data);
        setCurrentPage('dashboard');
      } catch (error) {
        console.error('Error reading stored user data:', error);
      }
    }
  }, []);

  const handleLoginSuccess = (data: UserData) => {
    setUserData(data);
    sessionStorage.setItem('riba_user_data', JSON.stringify(data));
    setCurrentPage('form');
  };

  const handleFormSubmit = () => {
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    sessionStorage.removeItem('riba_user_data');
    setUserData(null);
    setCurrentPage('login');
  };

  const handleStartForm = () => {
    setCurrentPage('form');
  };

  if (currentPage === 'login') {
    return <LoginForm onLoginSuccess={handleLoginSuccess} />;
  }

  if (currentPage === 'form' && userData) {
    return (
      <AnketForm
        userData={userData}
        onSubmitSuccess={handleFormSubmit}
        onLogout={handleLogout}
      />
    );
  }

  if (currentPage === 'dashboard') {
    return <Dashboard onStartForm={handleStartForm} onLogout={handleLogout} />;
  }

  return null;
}
