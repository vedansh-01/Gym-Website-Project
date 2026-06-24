"use client";

import { useState } from 'react';
import { MapPin, Search, Phone, Mail, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

type GymLocation = {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string | null;
  email: string | null;
  amenities: string | null;
  timings: string | null;
  imageUrl: string | null;
};

export default function LocationsClient({ initialLocations, session }: { initialLocations: GymLocation[], session: any }) {
  const [search, setSearch] = useState('');

  const filtered = initialLocations.filter(loc => 
    loc.city.toLowerCase().includes(search.toLowerCase()) || 
    loc.state.toLowerCase().includes(search.toLowerCase()) ||
    loc.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar session={session} />
      <main style={{ paddingTop: '100px', minHeight: '100vh' }}>
        <div className="container">
          <div className="section-header">
            <h2>Find Your Nearest FlexCore</h2>
            <p>We are expanding rapidly. Search by your city or state to find world-class facilities near you.</p>
          </div>

          <div style={{ maxWidth: '600px', margin: '0 auto 40px', position: 'relative' }}>
            <Search size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search by city, state, or branch name..." 
              className="input" 
              style={{ paddingLeft: '48px', height: '56px', fontSize: 'var(--text-lg)', borderRadius: 'var(--radius-xl)' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="grid-responsive-lg">
            {filtered.map(loc => {
              const amenities = loc.amenities ? JSON.parse(loc.amenities) : [];
              return (
                <div key={loc.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  {loc.imageUrl && (
                    <div style={{ height: '200px', width: '100%', overflow: 'hidden' }}>
                      <img src={loc.imageUrl} alt={loc.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                  <div style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-light)', marginBottom: '8px', fontSize: 'var(--text-sm)' }}>
                      <MapPin size={16} />
                      {loc.city}, {loc.state}
                    </div>
                    <h3 style={{ fontSize: 'var(--text-2xl)', marginBottom: '16px' }}>{loc.name}</h3>
                    
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: 'var(--text-sm)' }}>
                      {loc.address}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px', fontSize: 'var(--text-sm)' }}>
                      {loc.phone && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                          <Phone size={16} /> {loc.phone}
                        </div>
                      )}
                      {loc.timings && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                          <Clock size={16} /> {loc.timings}
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {amenities.map((am: string, i: number) => (
                        <span key={i} className="badge badge-muted">{am}</span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
              <MapPin size={48} style={{ opacity: 0.2, margin: '0 auto 16px' }} />
              <h3>No locations found matching "{search}"</h3>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
