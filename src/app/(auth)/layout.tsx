import { Dumbbell } from 'lucide-react';
import styles from './auth.module.css';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.splitLayout}>
      <div className={styles.brandingPanel}>
        <div className={styles.brandingBackground} />
        <div className={styles.brandingContent}>
          <div className={styles.logo}>
            <Dumbbell size={36} color="#7C3AED" />
            FlexCore
          </div>
          
          <h2 className={styles.quote}>
            "The only bad workout is the one that didn't happen."
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Join India's most premium fitness network. Access world-class equipment, 
            expert trainers, and exclusive amenities across 25+ cities.
          </p>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statValue}>25+</div>
              <div className={styles.statLabel}>Locations in India</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>50k+</div>
              <div className={styles.statLabel}>Active Members</div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.formPanel}>
        {children}
      </div>
    </div>
  );
}
