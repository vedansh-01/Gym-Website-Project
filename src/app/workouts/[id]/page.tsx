import { prisma } from '@/lib/prisma';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { notFound } from 'next/navigation';
import { Clock, Flame, Dumbbell, TrendingUp, ChevronLeft, Info } from 'lucide-react';
import Link from 'next/link';

export default async function WorkoutDetailPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  
  // We actually use the slug in the URL parameter based on the link we generated
  const slug = params.id;
  
  const plan = await prisma.workoutPlan.findUnique({
    where: { slug },
    include: {
      exercises: {
        orderBy: { order: 'asc' },
        include: { exercise: true }
      }
    }
  });

  if (!plan) {
    notFound();
  }

  return (
    <>
      <Navbar session={session} />
      <main style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '64px' }}>
        <div className="container-sm">
          <Link href="/workouts" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '32px' }}>
            <ChevronLeft size={20} /> Back to Workouts
          </Link>

          <div style={{ 
            background: 'var(--gradient-card)', 
            padding: '40px', 
            borderRadius: 'var(--radius-xl)', 
            border: '1px solid var(--border-subtle)',
            marginBottom: '48px'
          }}>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
              <span className="badge badge-primary">{plan.category}</span>
              <span className="badge badge-muted">{plan.difficulty}</span>
            </div>
            
            <h1 style={{ fontSize: 'var(--text-4xl)', marginBottom: '16px' }}>{plan.name}</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', lineHeight: 1.6, marginBottom: '32px' }}>
              {plan.description}
            </p>

            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', fontWeight: 600 }}>
                <Clock size={20} color="var(--primary-light)" /> {plan.duration} Minutes
              </div>
              {plan.calories && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', fontWeight: 600 }}>
                  <Flame size={20} color="var(--accent-light)" /> ~{plan.calories} Calories Burned
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', fontWeight: 600 }}>
                <Dumbbell size={20} color="#FCD34D" /> {plan.exercises.length} Exercises
              </div>
            </div>
          </div>

          <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: '24px' }}>Workout Routine</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {plan.exercises.map((item, index) => (
              <div key={item.id} className="card-glass" style={{ display: 'flex', gap: '24px', padding: '24px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: 'var(--primary)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: 'var(--text-lg)',
                  flexShrink: 0
                }}>
                  {index + 1}
                </div>
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '8px' }}>{item.exercise.name}</h3>
                  <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <span className="badge badge-muted">Sets: {item.sets}</span>
                    <span className="badge badge-muted">Reps: {item.reps}</span>
                    {item.restSeconds && <span className="badge badge-muted">Rest: {item.restSeconds}s</span>}
                  </div>
                  
                  {item.exercise.instructions && (
                    <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6, marginBottom: '12px' }}>
                      {item.exercise.instructions}
                    </div>
                  )}

                  {item.exercise.tips && (
                    <div style={{ 
                      background: 'rgba(6, 182, 212, 0.1)', 
                      padding: '12px', 
                      borderRadius: 'var(--radius-sm)', 
                      border: '1px solid rgba(6, 182, 212, 0.2)',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--accent-light)',
                      display: 'flex',
                      gap: '8px',
                      alignItems: 'flex-start'
                    }}>
                      <Info size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {JSON.parse(item.exercise.tips).map((tip: string, i: number) => (
                          <li key={i}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
