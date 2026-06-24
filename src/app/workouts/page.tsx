import { prisma } from '@/lib/prisma';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import { Clock, Flame, Dumbbell, TrendingUp } from 'lucide-react';

export default async function WorkoutsPage() {
  const session = await getServerSession(authOptions);
  
  const workouts = await prisma.workoutPlan.findMany({
    orderBy: [
      { featured: 'desc' },
      { name: 'asc' }
    ]
  });

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'BEGINNER': return 'var(--success)';
      case 'INTERMEDIATE': return 'var(--warning)';
      case 'ADVANCED': return 'var(--error)';
      default: return 'var(--text-muted)';
    }
  };

  return (
    <>
      <Navbar session={session} />
      <main style={{ paddingTop: '100px', minHeight: '100vh' }}>
        <div className="container">
          <div className="section-header">
            <div className="badge badge-primary" style={{ marginBottom: '16px' }}>Workout Library</div>
            <h2>Curated Training Plans</h2>
            <p>From full-body fat burners to targeted hypertrophy. Find the perfect routine for your goals.</p>
          </div>

          <div className="grid-responsive-lg">
            {workouts.map(plan => (
              <Link key={plan.id} href={`/workouts/${plan.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ height: '100%', padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  {plan.imageUrl ? (
                    <div style={{ height: '220px', width: '100%', overflow: 'hidden' }}>
                      <img src={plan.imageUrl} alt={plan.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  ) : (
                    <div style={{ height: '160px', width: '100%', background: 'var(--gradient-card)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Dumbbell size={48} color="rgba(255,255,255,0.2)" />
                    </div>
                  )}

                  <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <span className="badge badge-accent">{plan.category}</span>
                      {plan.featured && <span className="badge badge-warning" style={{ background: 'transparent', border: '1px solid #FCD34D' }}>Featured</span>}
                    </div>

                    <h3 style={{ fontSize: 'var(--text-2xl)', marginBottom: '8px', color: 'var(--text-primary)' }}>{plan.name}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginBottom: '24px', flex: 1 }}>
                      {plan.description}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
                      <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: 'var(--text-xs)' }}>
                          <Clock size={14} /> {plan.duration}m
                        </div>
                        {plan.calories && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: 'var(--text-xs)' }}>
                            <Flame size={14} /> {plan.calories} kcal
                          </div>
                        )}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: getDifficultyColor(plan.difficulty), fontSize: 'var(--text-xs)', fontWeight: 700 }}>
                        <TrendingUp size={14} /> {plan.difficulty}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
