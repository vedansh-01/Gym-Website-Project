import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { Activity, Target, Dumbbell, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default async function DashboardOverview() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.id) {
    return <div>Unauthorized</div>;
  }

  // Fetch summary data
  const membership = await prisma.membership.findFirst({
    where: { userId: session.user.id, status: 'ACTIVE' },
    include: { plan: true },
  });

  const goalsCount = await prisma.fitnessGoal.count({
    where: { userId: session.user.id, status: 'IN_PROGRESS' }
  });

  const workoutLogs = await prisma.workoutLog.findMany({
    where: { userId: session.user.id },
    orderBy: { date: 'desc' },
    take: 5
  });

  return (
    <div>
      {/* Welcome Banner */}
      <div style={{
        background: 'var(--gradient-card)',
        padding: '32px 40px',
        borderRadius: 'var(--radius-xl)',
        marginBottom: '32px',
        border: '1px solid var(--glass-border)',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '8px' }}>
          Welcome back, {session.user.name?.split(' ')[0]}! ⚡
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)' }}>
          "Success starts with self-discipline." Ready to crush today's goals?
        </p>
      </div>

      {/* Summary Grid */}
      <div className="grid-responsive" style={{ marginBottom: '40px' }}>
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ background: 'rgba(124, 58, 237, 0.15)', padding: '8px', borderRadius: '8px' }}>
              <Activity size={20} color="var(--primary-light)" />
            </div>
            <span className="stat-label">Membership Status</span>
          </div>
          {membership ? (
            <>
              <div className="stat-value" style={{ fontSize: 'var(--text-2xl)' }}>{membership.plan.name}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--success)' }}>Active (Valid till {new Date(membership.endDate).toLocaleDateString()})</div>
            </>
          ) : (
            <>
              <div className="stat-value" style={{ fontSize: 'var(--text-xl)', color: 'var(--error)' }}>No Active Plan</div>
              <Link href="/#pricing" style={{ fontSize: 'var(--text-xs)', color: 'var(--primary-light)' }}>View Plans &rarr;</Link>
            </>
          )}
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ background: 'rgba(6, 182, 212, 0.15)', padding: '8px', borderRadius: '8px' }}>
              <Target size={20} color="var(--accent-light)" />
            </div>
            <span className="stat-label">Active Goals</span>
          </div>
          <div className="stat-value">{goalsCount}</div>
          <Link href="/dashboard/goals" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Manage Goals</Link>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ background: 'rgba(245, 158, 11, 0.15)', padding: '8px', borderRadius: '8px' }}>
              <Dumbbell size={20} color="#FCD34D" />
            </div>
            <span className="stat-label">Total Workouts</span>
          </div>
          <div className="stat-value">{workoutLogs.length}</div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Logged this month</div>
        </div>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        
        {/* Quick Actions */}
        <div className="card">
          <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '24px' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Link href="/dashboard/workouts/new" className="btn btn-primary btn-full" style={{ padding: '16px', justifyContent: 'space-between' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Dumbbell size={20} /> Log New Workout</span>
              <ArrowRight size={20} />
            </Link>
            <Link href="/dashboard/membership" className="btn btn-secondary btn-full" style={{ padding: '16px', justifyContent: 'space-between' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Activity size={20} /> View Gym Card</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>

        {/* Recent Workouts */}
        <div className="card">
          <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '24px' }}>Recent Workouts</h3>
          {workoutLogs.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {workoutLogs.map(log => (
                <div key={log.id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                    <Calendar size={20} color="var(--text-secondary)" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{new Date(log.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>Duration: {log.duration} mins</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
              <Dumbbell size={40} style={{ opacity: 0.2, margin: '0 auto 16px' }} />
              <p>No workouts logged yet.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
