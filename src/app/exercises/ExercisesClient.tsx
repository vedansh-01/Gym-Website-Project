"use client";

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Search, Dumbbell, Activity, Info } from 'lucide-react';

type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
  equipment: string | null;
  difficulty: string;
  instructions: string | null;
  tips: string | null;
  imageUrl: string | null;
};

export default function ExercisesClient({ initialExercises, session }: { initialExercises: Exercise[], session: any }) {
  const [search, setSearch] = useState('');
  const [muscleFilter, setMuscleFilter] = useState('ALL');
  const [equipmentFilter, setEquipmentFilter] = useState('ALL');

  // Extract unique filter options
  const muscles = Array.from(new Set(initialExercises.map(e => e.muscleGroup))).sort();
  const equipments = Array.from(new Set(initialExercises.map(e => e.equipment).filter(Boolean) as string[])).sort();

  const filtered = initialExercises.filter(ex => {
    const matchSearch = ex.name.toLowerCase().includes(search.toLowerCase());
    const matchMuscle = muscleFilter === 'ALL' || ex.muscleGroup === muscleFilter;
    const matchEquipment = equipmentFilter === 'ALL' || ex.equipment === equipmentFilter;
    return matchSearch && matchMuscle && matchEquipment;
  });

  return (
    <>
      <Navbar session={session} />
      <main style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '64px' }}>
        <div className="container">
          <div className="section-header">
            <div className="badge badge-accent" style={{ marginBottom: '16px' }}>Exercise Library</div>
            <h2>Master Your Form</h2>
            <p>Browse our extensive database of exercises. Filter by muscle group or equipment to build your perfect routine.</p>
          </div>

          <div className="card-glass" style={{ marginBottom: '40px', display: 'flex', gap: '16px', flexWrap: 'wrap', padding: '24px' }}>
            <div style={{ flex: '1 1 300px', position: 'relative' }}>
              <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                placeholder="Search exercises..." 
                className="input" 
                style={{ paddingLeft: '44px' }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <div style={{ flex: '1 1 200px' }}>
              <select className="input" value={muscleFilter} onChange={(e) => setMuscleFilter(e.target.value)} style={{ appearance: 'none' }}>
                <option value="ALL">All Muscle Groups</option>
                {muscles.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            <div style={{ flex: '1 1 200px' }}>
              <select className="input" value={equipmentFilter} onChange={(e) => setEquipmentFilter(e.target.value)} style={{ appearance: 'none' }}>
                <option value="ALL">All Equipment</option>
                {equipments.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
          </div>

          <div className="grid-responsive-lg">
            {filtered.map(ex => (
              <div key={ex.id} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                {ex.imageUrl ? (
                  <div style={{ height: '200px', width: '100%', overflow: 'hidden' }}>
                    <img src={ex.imageUrl} alt={ex.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ) : (
                  <div style={{ height: '140px', width: '100%', background: 'var(--gradient-card)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Activity size={40} color="rgba(255,255,255,0.2)" />
                  </div>
                )}

                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                    <span className="badge badge-primary">{ex.muscleGroup}</span>
                    {ex.equipment && <span className="badge badge-muted">{ex.equipment}</span>}
                  </div>

                  <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '12px' }}>{ex.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginBottom: '16px', flex: 1, lineHeight: 1.6 }}>
                    {ex.instructions ? (ex.instructions.length > 120 ? ex.instructions.slice(0, 120) + '...' : ex.instructions) : 'No instructions available.'}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}>
                      Difficulty: <span style={{ color: ex.difficulty === 'ADVANCED' ? 'var(--error)' : ex.difficulty === 'INTERMEDIATE' ? 'var(--warning)' : 'var(--success)' }}>{ex.difficulty}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
              <Dumbbell size={48} style={{ opacity: 0.2, margin: '0 auto 16px' }} />
              <h3>No exercises found matching your filters</h3>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
