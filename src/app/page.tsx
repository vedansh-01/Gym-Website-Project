import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesGrid from '@/components/FeaturesGrid';
import Footer from '@/components/Footer';
import PricingCards from '@/components/PricingCards';
import { Check, Star, MapPin } from 'lucide-react';
import Link from 'next/link';

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  
  // Fetch active plans ordered by price
  const plans = await prisma.plan.findMany({
    where: { active: true },
    orderBy: { price: 'asc' }
  });

  // Mock Testimonials
  const testimonials = [
    { name: "Rahul Sharma", role: "Software Engineer", content: "FlexCore completely changed my lifestyle. The trainers are top-notch and the 24/7 access is perfect for my crazy hours.", rating: 5 },
    { name: "Priya Desai", role: "Marketing Director", content: "The premium amenities like the steam room and the cleanliness of the facilities make every workout feel like a spa visit.", rating: 5 },
    { name: "Arjun Reddy", role: "Professional Athlete", content: "I've trained at gyms around the world, and FlexCore's equipment and layout rival the absolute best globally.", rating: 5 }
  ];

  // Mock Locations Preview
  const topLocations = [
    { city: "Mumbai", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop" },
    { city: "Bengaluru", image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop" },
    { city: "Delhi", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <>
      <Navbar session={session} />
      
      <main>
        <HeroSection />
        
        <FeaturesGrid />

        {/* --- Testimonials Section --- */}
        <section className="section" style={{ background: 'var(--bg-surface)' }}>
          <div className="container">
            <div className="section-header">
              <div className="badge badge-accent" style={{ marginBottom: '16px' }}>Testimonials</div>
              <h2>Don't Just Take Our Word For It</h2>
            </div>

            <div className="grid-responsive-lg">
              {testimonials.map((t, i) => (
                <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={18} fill="var(--warning)" color="var(--warning)" />
                    ))}
                  </div>
                  <p style={{ fontStyle: 'italic', flex: 1 }}>"{t.content}"</p>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{t.name}</div>
                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Locations Preview Section --- */}
        <section id="locations" className="section">
          <div className="container">
            <div className="section-header">
              <h2>Find A Club Near You</h2>
              <p>With 25+ locations across India's major cities, your next workout is always within reach.</p>
            </div>

            <div className="grid-3" style={{ gap: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
              {topLocations.map((loc, i) => (
                <div key={i} style={{
                  position: 'relative',
                  height: '300px',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-card)'
                }}>
                  <img 
                    src={loc.image} 
                    alt={`${loc.city} Gym`} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: '24px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: 'var(--text-2xl)', fontWeight: 800 }}>
                      <MapPin size={24} color="var(--accent)" />
                      {loc.city}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <button className="btn btn-secondary">View All 25+ Locations</button>
            </div>
          </div>
        </section>

        {/* --- Pricing Plans Section --- */}
        <section id="pricing" className="section" style={{ background: 'var(--bg-surface)' }}>
          <div className="container">
            <div className="section-header">
              <div className="badge badge-primary" style={{ marginBottom: '16px' }}>Memberships</div>
              <h2>Choose Your Transformation</h2>
              <p>Transparent pricing, no hidden fees. Select the plan that matches your ambition.</p>
            </div>

            <PricingCards plans={plans} session={session} />
          </div>
        </section>

      </main>
      
      <Footer />
    </>
  );
}
