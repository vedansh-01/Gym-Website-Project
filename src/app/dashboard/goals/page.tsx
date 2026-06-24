"use client";

import { useState, useEffect } from 'react';
import { Target, Plus, Trash2, CheckCircle, Edit2, TrendingUp } from 'lucide-react';

type Goal = {
  id: string;
  type: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  status: string;
  deadline: string | null;
};

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [showForm, setShowForm] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: '', type: 'WEIGHT_LOSS', target: '', unit: 'kg' });
  
  const fetchGoals = async () => {
    try {
      const res = await fetch('/api/goals');
      if (res.ok) {
        const data = await res.json();
        setGoals(data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/goals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newGoal)
    });
    if (res.ok) {
      setNewGoal({ title: '', type: 'WEIGHT_LOSS', target: '', unit: 'kg' });
      setShowForm(false);
      fetchGoals();
    }
  };

  const handleUpdateCurrent = async (id: string, newCurrent: number) => {
    await fetch(`/api/goals/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current: newCurrent })
    });
    fetchGoals();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this goal?")) {
      await fetch(`/api/goals/${id}`, { method: 'DELETE' });
      fetchGoals();
    }
  };

  const handleArchive = async (id: string) => {
    await fetch(`/api/goals/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'ACHIEVED' })
    });
    fetchGoals();
  };

  // SVG Ring component
  const ProgressRing = ({ current, target }: { current: number, target: number }) => {
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const progress = Math.min(100, Math.max(0, (current / target) * 100));
    const offset = circumference - (progress / 100) * circumference;

    return (
      <div style={{ position: 'relative', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="80" height="80" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="40" cy="40" r={radius} fill="transparent" stroke="var(--bg-card-hover)" strokeWidth="6" />
          <circle 
            cx="40" 
            cy="40" 
            r={radius} 
            fill="transparent" 
            stroke="var(--primary-light)" 
            strokeWidth="6" 
            strokeDasharray={circumference} 
            strokeDashoffset={offset} 
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
          />
        </svg>
        <span style={{ position: 'absolute', fontSize: 'var(--text-sm)', fontWeight: 700 }}>
          {Math.round(progress)}%
        </span>
      </div>
    );
  };

  return (
    <div style={{ maxWidth: '1000px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: 'var(--text-3xl)' }}>Fitness Goals</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={20} /> New Goal
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="card-glass" style={{ padding: '24px', marginBottom: '32px' }}>
          <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '16px' }}>Create New Goal</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label className="label">Goal Title</label>
              <input required type="text" className="input" value={newGoal.title} onChange={e => setNewGoal({...newGoal, title: e.target.value})} placeholder="e.g. Lose 5kg before summer" />
            </div>
            <div>
              <label className="label">Goal Type</label>
              <select className="input" value={newGoal.type} onChange={e => setNewGoal({...newGoal, type: e.target.value})}>
                <option value="WEIGHT_LOSS">Weight Loss</option>
                <option value="MUSCLE_GAIN">Muscle Gain</option>
                <option value="ENDURANCE">Endurance</option>
                <option value="STRENGTH">Strength</option>
              </select>
            </div>
            <div>
              <label className="label">Target Value</label>
              <input required type="number" step="0.1" className="input" value={newGoal.target} onChange={e => setNewGoal({...newGoal, target: e.target.value})} placeholder="e.g. 5" />
            </div>
            <div>
              <label className="label">Unit</label>
              <input required type="text" className="input" value={newGoal.unit} onChange={e => setNewGoal({...newGoal, unit: e.target.value})} placeholder="e.g. kg, lbs, reps" />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button type="submit" className="btn btn-primary">Save Goal</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <p>Loading goals...</p>
      ) : goals.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
          <Target size={48} style={{ margin: '0 auto 16px', opacity: 0.2 }} />
          <h3>No goals set yet</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Set a target and start tracking your progress.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {goals.map(goal => (
            <div key={goal.id} className="card" style={{ display: 'flex', alignItems: 'center', padding: '24px', gap: '24px', opacity: goal.status === 'ACHIEVED' ? 0.7 : 1 }}>
              <ProgressRing current={goal.current} target={goal.target} />
              
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <span className="badge badge-primary">{goal.type.replace('_', ' ')}</span>
                  {goal.status === 'ACHIEVED' && <span className="badge badge-success">Achieved</span>}
                </div>
                <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '8px' }}>{goal.title}</h3>
                <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
                  Progress: <strong style={{ color: 'var(--text-primary)' }}>{goal.current}</strong> / {goal.target} {goal.unit}
                </div>
              </div>

              {goal.status === 'IN_PROGRESS' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input 
                      type="number" 
                      step="0.1"
                      className="input" 
                      style={{ width: '100px', height: '40px' }} 
                      defaultValue={goal.current}
                      onBlur={(e) => {
                        const val = parseFloat(e.target.value);
                        if (!isNaN(val) && val !== goal.current) handleUpdateCurrent(goal.id, val);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.currentTarget.blur();
                        }
                      }}
                    />
                    <span style={{ color: 'var(--text-muted)' }}>{goal.unit}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn btn-secondary" style={{ padding: '8px' }} onClick={() => handleArchive(goal.id)} title="Mark as Achieved">
                      <CheckCircle size={16} color="var(--success)" />
                    </button>
                    <button className="btn btn-secondary" style={{ padding: '8px' }} onClick={() => handleDelete(goal.id)} title="Delete Goal">
                      <Trash2 size={16} color="var(--error)" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
