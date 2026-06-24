import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { Dumbbell, QrCode, AlertCircle, Calendar } from 'lucide-react';
import Link from 'next/link';
import './membership.css';

export default async function MembershipPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.id) return <div>Unauthorized</div>;

  // Fetch active membership
  const membership = await prisma.membership.findFirst({
    where: { userId: session.user.id, status: 'ACTIVE' },
    include: { plan: true },
  });

  // Fetch payment history
  const payments = await prisma.payment.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
  });

  // Determine tier class for the badge
  const getTierClass = (tierName: string) => {
    const t = tierName.toLowerCase();
    if (t.includes('silver')) return 'cardTierSilver';
    if (t.includes('gold')) return 'cardTierGold';
    if (t.includes('platinum')) return 'cardTierPlatinum';
    return '';
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'SUCCESS': return 'historyStatusSuccess';
      case 'PENDING': return 'historyStatusPending';
      case 'FAILED': return 'historyStatusFailed';
      default: return '';
    }
  };

  return (
    <div style={{ maxWidth: '800px' }}>
      <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '32px' }}>Membership Details</h1>

      {membership ? (
        <>
          <div className="virtualCard">
            <div className="cardHeader">
              <div className="cardBrand">
                <Dumbbell size={24} color="var(--primary-light)" />
                FlexCore
              </div>
              <div className={`cardTier ${getTierClass(membership.plan.name)}`}>
                {membership.plan.name} Tier
              </div>
            </div>

            <div className="cardBody">
              <div>
                <div className="cardNumber">
                  {membership.cardNumber || 'ABF-XXXX-XXXX'}
                </div>
                <div className="cardHolder">
                  {session.user.name}
                </div>
                <div className="cardDates">
                  Valid: {new Date(membership.startDate).toLocaleDateString()} - {new Date(membership.endDate).toLocaleDateString()}
                </div>
              </div>
              <div className="qrPlaceholder">
                <QrCode color="#000" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '16px' }}>Payment History</h3>
            {payments.length > 0 ? (
              <div className="historyList">
                {payments.map(payment => (
                  <div key={payment.id} className="historyItem">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                        <Calendar size={20} color="var(--text-secondary)" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{payment.description || 'Membership Payment'}</div>
                        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                          {new Date(payment.createdAt).toLocaleDateString()} &middot; {payment.razorpayOrderId || 'N/A'}
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>
                        ₹{payment.amount}
                      </div>
                      <div className={`historyStatus ${getStatusClass(payment.status)}`}>
                        {payment.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>No payment history found.</p>
            )}
          </div>
        </>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '64px 24px' }}>
          <AlertCircle size={48} color="var(--error)" style={{ margin: '0 auto 16px', opacity: 0.8 }} />
          <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: '12px' }}>No Active Membership</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', maxWidth: '400px', marginInline: 'auto' }}>
            You currently do not have an active fitness plan. Choose a membership tier to generate your virtual gym card and unlock facility access.
          </p>
          <Link href="/#pricing" className="btn btn-primary btn-lg">
            View Pricing Plans
          </Link>
        </div>
      )}
    </div>
  );
}
