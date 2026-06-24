import { ReactNode } from 'react';
import Sidebar from '@/components/Sidebar';
import styles from './dashboard.module.css';

export const metadata = {
  title: 'Dashboard | FlexCore',
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.dashboardLayout}>
      <Sidebar />
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
}
