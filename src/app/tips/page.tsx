"use client";

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronDown, HelpCircle, HeartPulse, Apple, ShieldAlert } from 'lucide-react';
import { useSession } from 'next-auth/react';

const TIPS = [
  {
    category: 'Form & Safety',
    icon: <ShieldAlert size={20} color="var(--primary-light)" />,
    items: [
      { q: "Why is core engagement important during heavy lifts?", a: "Engaging your core acts as a natural weight belt. It stabilizes your spine, prevents lower back injuries, and allows you to transfer power more efficiently between your lower and upper body." },
      { q: "How do I know if I'm lifting too heavy?", a: "If your form breaks down (e.g., your back rounds during a deadlift, or you use momentum to swing the weight on bicep curls), the weight is too heavy. Always prioritize perfect form over heavier loads." },
      { q: "Should my knees pass my toes during squats?", a: "Yes, for most people. Restricting knee travel can actually place excessive stress on your lower back. As long as your heels remain flat on the ground and you feel no joint pain, letting your knees track naturally over your toes is safe and effective." },
    ]
  },
  {
    category: 'Recovery & Mobility',
    icon: <HeartPulse size={20} color="var(--accent-light)" />,
    items: [
      { q: "How many rest days do I actually need?", a: "It depends on your training intensity, but generally 1-2 rest days per week are recommended. Muscles grow during recovery, not during the workout itself. Overtraining can lead to plateaus and injury." },
      { q: "What's the difference between active and passive recovery?", a: "Passive recovery is doing nothing (like sleeping or watching TV). Active recovery involves light, low-intensity movement (like walking, yoga, or cycling) which increases blood flow to muscles and helps clear metabolic waste faster." },
      { q: "Is static stretching bad before a workout?", a: "Yes, holding static stretches before lifting can temporarily decrease muscle power output. Instead, use dynamic stretching (like leg swings or arm circles) to warm up, and save static stretching for after your workout to improve flexibility." },
    ]
  },
  {
    category: 'Nutrition & Fueling',
    icon: <Apple size={20} color="#FCD34D" />,
    items: [
      { q: "What should I eat before a workout?", a: "Aim for easily digestible carbohydrates and a small amount of protein 1-2 hours before training. For example: a banana with peanut butter, or oatmeal with a scoop of protein powder." },
      { q: "Do I need to drink protein immediately after lifting?", a: "The 'anabolic window' is actually much larger than 30 minutes. As long as you consume adequate daily protein and eat a protein-rich meal within a few hours of your workout, your muscle protein synthesis will be maximized." },
      { q: "How much water should I drink during a workout?", a: "A good rule of thumb is 200-300ml every 15-20 minutes during intense exercise. If you are sweating heavily or working out for over an hour, consider adding electrolytes to your water." },
    ]
  }
];

function AccordionItem({ q, a }: { q: string, a: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)',
      background: isOpen ? 'var(--bg-card-hover)' : 'var(--bg-card)',
      overflow: 'hidden',
      transition: 'var(--transition-base)'
    }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px',
          background: 'transparent',
          border: 'none',
          color: 'var(--text-primary)',
          fontSize: 'var(--text-lg)',
          fontWeight: 600,
          cursor: 'pointer',
          textAlign: 'left'
        }}
      >
        {q}
        <ChevronDown 
          size={20} 
          style={{ 
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease',
            color: 'var(--text-muted)'
          }} 
        />
      </button>
      <div style={{
        maxHeight: isOpen ? '500px' : '0',
        padding: isOpen ? '0 20px 20px 20px' : '0 20px',
        opacity: isOpen ? 1 : 0,
        transition: 'all 0.3s ease-in-out',
        color: 'var(--text-secondary)',
        lineHeight: 1.6
      }}>
        {a}
      </div>
    </div>
  );
}

export default function TipsPage() {
  const { data: session } = useSession();

  return (
    <>
      <Navbar session={session} />
      <main style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '64px' }}>
        <div className="container-sm">
          <div className="section-header">
            <div className="badge badge-primary" style={{ marginBottom: '16px' }}>Knowledge Base</div>
            <h2>Expert Fitness Tips</h2>
            <p>Optimize your training, accelerate your recovery, and dial in your nutrition with guidance from our certified coaches.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {TIPS.map((section, idx) => (
              <div key={idx}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: 'var(--text-2xl)', marginBottom: '24px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '8px' }}>
                    {section.icon}
                  </div>
                  {section.category}
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {section.items.map((item, i) => (
                    <AccordionItem key={i} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="card-gradient" style={{ marginTop: '64px', textAlign: 'center', padding: '40px' }}>
            <HelpCircle size={40} color="var(--primary-light)" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontSize: 'var(--text-2xl)', marginBottom: '12px' }}>Have more questions?</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Our personal trainers are available 24/7 on the floor at any FlexCore location.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
