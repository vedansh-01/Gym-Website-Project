"use client";

import Link from 'next/link';
import { Dumbbell, Instagram, Twitter, Youtube, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-surface)',
      borderTop: '1px solid var(--border-subtle)',
      paddingTop: '64px',
      paddingBottom: '32px',
      marginTop: '64px'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '48px',
          marginBottom: '48px'
        }}>
          {/* Brand Col */}
          <div>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px' }}>
              <Dumbbell color="var(--primary)" size={28} />
              FlexCore
            </Link>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '300px' }}>
              India's fastest growing premium fitness franchise. Empowering you to reach your peak potential.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a href="#" className="social-icon"><Instagram size={20} /></a>
              <a href="#" className="social-icon"><Twitter size={20} /></a>
              <a href="#" className="social-icon"><Youtube size={20} /></a>
              <a href="#" className="social-icon"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: 'var(--text-lg)', marginBottom: '20px' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link href="#features" className="footer-link">Features</Link>
              <Link href="#locations" className="footer-link">Locations</Link>
              <Link href="#pricing" className="footer-link">Pricing Plans</Link>
              <Link href="/register" className="footer-link">Join Now</Link>
              <Link href="/login" className="footer-link">Member Login</Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ fontSize: 'var(--text-lg)', marginBottom: '20px' }}>Legal</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link href="#" className="footer-link">Terms of Service</Link>
              <Link href="#" className="footer-link">Privacy Policy</Link>
              <Link href="#" className="footer-link">Refund Policy</Link>
              <Link href="#" className="footer-link">Gym Rules</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: 'var(--text-lg)', marginBottom: '20px' }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}>
                <Mail size={18} color="var(--primary-light)" />
                support@flexcore.in
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}>
                <Phone size={18} color="var(--primary-light)" />
                1800-123-4567
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: 'var(--text-secondary)' }}>
                <MapPin size={18} color="var(--primary-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Headquarters: <br/> Bandra Kurla Complex, Mumbai, 400051</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          textAlign: 'center'
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>
            &copy; {new Date().getFullYear()} FlexCore Fitness. All rights reserved.
          </p>
        </div>
      </div>

      <style jsx>{`
        .social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
          color: var(--text-primary);
          transition: all 0.2s ease;
        }
        .social-icon:hover {
          background: var(--primary);
          color: #fff;
          transform: translateY(-2px);
        }
        .footer-link {
          color: var(--text-secondary);
          transition: color 0.2s ease;
        }
        .footer-link:hover {
          color: var(--primary-light);
        }
      `}</style>
    </footer>
  );
}
