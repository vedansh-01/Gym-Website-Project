"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Activity } from 'lucide-react';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number, x: number, y: number, size: number, delay: number }>>([]);

  useEffect(() => {
    setMounted(true);
    // Generate random particles only on the client
    const generated = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      delay: Math.random() * 4
    }));
    setParticles(generated);
  }, []);

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      paddingTop: '80px', // offset for navbar
    }}>
      {/* Client-only Decorative Particles */}
      {mounted && particles.map(p => (
        <div key={p.id} style={{
          position: 'absolute',
          left: `${p.x}%`,
          top: `${p.y}%`,
          width: `${p.size}px`,
          height: `${p.size}px`,
          borderRadius: '50%',
          background: 'rgba(124, 58, 237, 0.3)',
          boxShadow: '0 0 10px rgba(6, 182, 212, 0.4)',
          animation: `float 6s ease-in-out infinite alternate`,
          animationDelay: `${p.delay}s`,
          zIndex: 0
        }} />
      ))}

      <div className="container" style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(6, 182, 212, 0.1)',
          border: '1px solid rgba(6, 182, 212, 0.2)',
          padding: '6px 16px',
          borderRadius: '999px',
          color: 'var(--accent-light)',
          fontSize: 'var(--text-sm)',
          fontWeight: 600,
          marginBottom: '24px',
          animation: 'fadeInDown 0.6s ease-out'
        }}>
          <Activity size={16} />
          <span>India's #1 Premium Gym Franchise</span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw + 1rem, 5.5rem)',
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          marginBottom: '24px',
          animation: 'scaleIn 0.8s ease-out'
        }}>
          Redefine Your Limits <br />
          <span className="gradient-text">Transform Your Life.</span>
        </h1>

        <p style={{
          fontSize: 'var(--text-lg)',
          color: 'var(--text-secondary)',
          maxWidth: '600px',
          margin: '0 auto 40px',
          lineHeight: 1.6,
          animation: 'fadeIn 1s ease-out 0.2s backwards'
        }}>
          Join the elite fitness community. Access world-class equipment, personalized training programs, and exclusive amenities across 25+ cities in India.
        </p>

        <div style={{
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          animation: 'fadeIn 1s ease-out 0.4s backwards'
        }}>
          <Link href="/register" className="btn btn-primary btn-xl" style={{ gap: '12px' }}>
            Start Your Journey <ArrowRight size={20} />
          </Link>
          <Link href="#pricing" className="btn btn-secondary btn-xl">
            View Plans
          </Link>
        </div>
      </div>
    </section>
  );
}
