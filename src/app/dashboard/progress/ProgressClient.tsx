"use client";

import { useState } from 'react';
import { Plus, TrendingDown, Scale } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type ProgressEntry = {
  id: string;
  weight: number | null;
  bodyFat: number | null;
  chest: number | null;
  waist: number | null;
  hips: number | null;
  notes: string | null;
  date: string;
};

export default function ProgressClient({ initialEntries }: { initialEntries: ProgressEntry[] }) {
  const [entries, setEntries] = useState<ProgressEntry[]>(initialEntries);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    weight: '',
    bodyFat: '',
    chest: '',
    waist: '',
    hips: '',
    notes: '',
    date: new Date().toISOString().slice(0, 10)
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) {
      const newEntry = await res.json();
      const updated = [...entries, newEntry].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      setEntries(updated);
      setShowForm(false);
      setFormData({
        weight: '', bodyFat: '', chest: '', waist: '', hips: '', notes: '', date: new Date().toISOString().slice(0, 10)
      });
    }
  };

  const chartData = entries.map(entry => ({
    name: new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    Weight: entry.weight,
    BodyFat: entry.bodyFat
  }));

  return (
    <div style={{ maxWidth: '1000px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: 'var(--text-3xl)' }}>Progress Tracker</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={20} /> Log Metrics
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card-glass" style={{ padding: '24px', marginBottom: '32px' }}>
          <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '16px' }}>Log Body Metrics</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label className="label">Date</label>
              <input required type="date" className="input" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
            <div>
              <label className="label">Weight (kg)</label>
              <input type="number" step="0.1" className="input" value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} placeholder="e.g. 75.5" />
            </div>
            <div>
              <label className="label">Body Fat %</label>
              <input type="number" step="0.1" className="input" value={formData.bodyFat} onChange={e => setFormData({...formData, bodyFat: e.target.value})} placeholder="e.g. 15.2" />
            </div>
            <div>
              <label className="label">Chest (cm)</label>
              <input type="number" step="0.1" className="input" value={formData.chest} onChange={e => setFormData({...formData, chest: e.target.value})} />
            </div>
            <div>
              <label className="label">Waist (cm)</label>
              <input type="number" step="0.1" className="input" value={formData.waist} onChange={e => setFormData({...formData, waist: e.target.value})} />
            </div>
            <div>
              <label className="label">Hips (cm)</label>
              <input type="number" step="0.1" className="input" value={formData.hips} onChange={e => setFormData({...formData, hips: e.target.value})} />
            </div>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label className="label">Notes</label>
            <input type="text" className="input" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} placeholder="How are you feeling?" />
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button type="submit" className="btn btn-primary">Save Entry</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      {entries.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
          <TrendingDown size={48} style={{ margin: '0 auto 16px', opacity: 0.2 }} />
          <h3>No progress logged</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Log your first entry to see your progress chart.</p>
        </div>
      ) : (
        <>
          <div className="card" style={{ marginBottom: '32px', height: '400px', padding: '24px' }}>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '24px' }}>Trends Overview</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" stroke="var(--primary-light)" axisLine={false} tickLine={false} tick={{ fill: 'var(--primary-light)' }} domain={['auto', 'auto']} />
                <YAxis yAxisId="right" orientation="right" stroke="var(--accent-light)" axisLine={false} tickLine={false} tick={{ fill: 'var(--accent-light)' }} domain={['auto', 'auto']} />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px' }} 
                  itemStyle={{ fontWeight: 600 }}
                />
                <Line yAxisId="left" type="monotone" dataKey="Weight" stroke="var(--primary-light)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                <Line yAxisId="right" type="monotone" dataKey="BodyFat" stroke="var(--accent-light)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <h3 style={{ fontSize: 'var(--text-2xl)', marginBottom: '16px' }}>History Log</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[...entries].reverse().map(entry => (
              <div key={entry.id} className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                  <Scale size={24} color="var(--primary-light)" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-lg)', marginBottom: '4px' }}>
                    {new Date(entry.date).toLocaleDateString()}
                  </div>
                  <div style={{ display: 'flex', gap: '16px', color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
                    {entry.weight && <span>Weight: {entry.weight} kg</span>}
                    {entry.bodyFat && <span>Body Fat: {entry.bodyFat}%</span>}
                    {entry.chest && <span>Chest: {entry.chest} cm</span>}
                    {entry.waist && <span>Waist: {entry.waist} cm</span>}
                  </div>
                </div>
                {entry.notes && (
                  <div style={{ maxWidth: '300px', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', fontStyle: 'italic', background: 'rgba(0,0,0,0.2)', padding: '8px 12px', borderRadius: 'var(--radius-sm)' }}>
                    "{entry.notes}"
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
