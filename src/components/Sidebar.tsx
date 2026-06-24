"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Dumbbell, LayoutDashboard, CreditCard, Target, Activity, ClipboardList, LogOut } from 'lucide-react';
import styles from '@/app/dashboard/dashboard.module.css';

const NAV_LINKS = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/membership', label: 'Membership', icon: CreditCard },
  { href: '/dashboard/goals', label: 'Fitness Goals', icon: Target },
  { href: '/dashboard/progress', label: 'Progress Tracking', icon: Activity },
  { href: '/dashboard/workouts', label: 'Workout Logger', icon: ClipboardList },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <Link href="/" className={styles.brand}>
        <Dumbbell color="var(--primary)" size={28} />
        FlexCore
      </Link>

      <nav className={styles.navMenu}>
        {NAV_LINKS.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link 
              key={link.href} 
              href={link.href}
              className={isActive ? styles.navLinkActive : styles.navLink}
            >
              <Icon size={20} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <button className={styles.logoutBtn} onClick={() => signOut({ callbackUrl: '/' })}>
        <LogOut size={20} />
        Sign Out
      </button>
    </aside>
  );
}
