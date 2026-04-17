'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminLogin from '@/components/riba/admin-login';

export default function AdminLoginPage() {
  const router = useRouter();

  const handleLoginSuccess = (token: string) => {
    // Store token in sessionStorage
    sessionStorage.setItem('adminToken', token);
    // Redirect to admin dashboard
    router.push('/admin');
  };

  return <AdminLogin onLoginSuccess={handleLoginSuccess} />;
}
