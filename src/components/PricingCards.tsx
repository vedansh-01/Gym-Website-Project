"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2 } from 'lucide-react';
import Link from 'next/link';

// Dynamically load Razorpay script
const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-script')) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.id = 'razorpay-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

type Plan = {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string;
  popular: boolean;
};

export default function PricingCards({ plans, session }: { plans: Plan[], session: any }) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [mockModal, setMockModal] = useState<{ isOpen: boolean; orderId: string; planId: string; planName: string; amount: number } | null>(null);

  const handleCheckout = async (plan: Plan) => {
    if (!session) {
      router.push('/login');
      return;
    }

    setLoadingId(plan.id);
    try {
      // 1. Create Order
      const res = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId: plan.id })
      });
      
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || 'Failed to create order');

      // 2. Handle Mock Simulator vs Real Razorpay
      if (data.isMock) {
        setMockModal({
          isOpen: true,
          orderId: data.orderId,
          planId: plan.id,
          planName: plan.name,
          amount: plan.price
        });
        setLoadingId(null);
        return;
      }

      // 3. Real Razorpay Flow
      const isLoaded = await loadRazorpay();
      if (!isLoaded) {
        alert('Failed to load Razorpay SDK');
        setLoadingId(null);
        return;
      }

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: 'FlexCore Fitness',
        description: `Subscription to ${plan.name} plan`,
        order_id: data.orderId,
        handler: async function (response: any) {
          // Verify
          const verifyRes = await fetch('/api/payments/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
              planId: plan.id
            })
          });
          if (verifyRes.ok) {
            router.push('/dashboard/membership');
          } else {
            alert('Payment verification failed');
          }
        },
        prefill: {
          name: session.user.name,
          email: session.user.email,
        },
        theme: {
          color: '#7C3AED'
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        alert(`Payment Failed: ${response.error.description}`);
      });
      rzp.open();
      
    } catch (err) {
      console.error(err);
      alert('An error occurred during checkout');
    } finally {
      setLoadingId(null);
    }
  };

  const handleMockSuccess = async () => {
    if (!mockModal) return;
    try {
      const res = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: mockModal.orderId,
          paymentId: `pay_mock_${Date.now()}`,
          signature: 'mock_signature',
          planId: mockModal.planId
        })
      });
      
      if (res.ok) {
        setMockModal(null);
        router.push('/dashboard/membership');
      } else {
        alert('Mock verification failed');
      }
    } catch (err) {
      console.error(err);
      alert('Error during mock verification');
    }
  };

  return (
    <>
      <div className="grid-responsive-lg" style={{ alignItems: 'center', position: 'relative' }}>
        {plans.map((plan) => {
          const featuresList = JSON.parse(plan.features as string);
          const isPopular = plan.popular;
          const isLoading = loadingId === plan.id;
          
          return (
            <div key={plan.id} className={isPopular ? 'card-primary' : 'card'} style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              padding: '40px 32px',
              borderRadius: 'var(--radius-xl)',
              background: isPopular ? 'var(--bg-card-hover)' : 'var(--bg-card)',
              border: '1px solid',
              borderColor: isPopular ? 'var(--primary)' : 'var(--border-subtle)',
              transform: isPopular ? 'scale(1.02)' : 'scale(1)',
              zIndex: isPopular ? 10 : 1
            }}>
              {isPopular && (
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: 'var(--gradient-primary)',
                  color: '#fff',
                  padding: '6px 16px',
                  borderRadius: '999px',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}>
                  Most Popular
                </div>
              )}
              
              <h3 style={{ fontSize: 'var(--text-2xl)', marginBottom: '8px' }}>{plan.name}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', minHeight: '48px' }}>{plan.description}</p>
              
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '32px' }}>
                <span style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
                  ₹{plan.price}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>/mo</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px', flex: 1 }}>
                {featuresList.map((f: string, i: number) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <Check size={20} color={isPopular ? "var(--primary-light)" : "var(--accent)"} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{f}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => handleCheckout(plan)}
                disabled={isLoading}
                className={`btn btn-full btn-lg ${isPopular ? 'btn-primary' : 'btn-secondary'}`}
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} /> : `Choose ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Sandbox Simulator Modal */}
      {mockModal && mockModal.isOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-overlay)',
          backdropFilter: 'var(--glass-blur)',
          animation: 'fadeIn 0.3s ease-out'
        }}>
          <div className="card-glass" style={{ width: '100%', maxWidth: '400px', padding: '32px', textAlign: 'center' }}>
            <div style={{ 
              background: 'rgba(245, 158, 11, 0.15)', 
              color: '#FCD34D', 
              padding: '4px 12px', 
              borderRadius: '999px', 
              display: 'inline-block',
              fontSize: 'var(--text-xs)',
              fontWeight: 700,
              marginBottom: '24px'
            }}>
              DEVELOPER SANDBOX
            </div>
            
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '16px' }}>Mock Checkout</h3>
            
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '24px', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>Plan</span>
                <span style={{ fontWeight: 600 }}>{mockModal.planName}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>Amount</span>
                <span style={{ fontWeight: 600 }}>₹{mockModal.amount}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>Order ID</span>
                <span style={{ fontWeight: 400, fontSize: 'var(--text-xs)', color: 'var(--primary-light)' }}>{mockModal.orderId.slice(0, 15)}...</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button onClick={handleMockSuccess} className="btn btn-primary btn-full">
                Simulate Success
              </button>
              <button onClick={() => setMockModal(null)} className="btn btn-ghost btn-full">
                Cancel Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
