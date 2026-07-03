import { useEffect } from 'react';
import { useLocation } from 'wouter';
import AdminDashboard from './AdminDashboard';

export default function AdminDashboardProtected() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const session = localStorage.getItem('adminSession');
    if (!session) {
      setLocation('/admin-login');
      return;
    }

    try {
      const parsed = JSON.parse(session);
      // Check if session is still valid (24 hours)
      const now = new Date().getTime();
      const sessionTime = parsed.timestamp || 0;
      const isExpired = now - sessionTime > 24 * 60 * 60 * 1000;

      if (isExpired) {
        localStorage.removeItem('adminSession');
        setLocation('/admin-login');
      }
    } catch {
      localStorage.removeItem('adminSession');
      setLocation('/admin-login');
    }
  }, [setLocation]);

  return <AdminDashboard />;
}
