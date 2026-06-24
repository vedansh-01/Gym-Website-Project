"use client";

import { useState } from 'react';
import { Plus, Calendar, Dumbbell } from 'lucide-react';

type ExerciseMini = { id: string, name: string, muscleGroup: string };
type Log = {
  id: string;
  exercise: { name: string };
  sets: number;
  reps: number;
  weight: number | null;
  duration: number | null;
  notes: string | null;
  date: string;
};

export default function WorkoutLoggerClient({ exercises, initialLogs }: { exercises: ExerciseMini[], initialLogs: any[] }) {
  const [logs, setLogs] = useState<Log[]>(initialLogs);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    exerciseId: exercises[0]?.id || '',
    sets: '',
    reps: '',
    weight: '',
    duration: '',
    notes: '',
    date: new Date().toISOString().slice(0, 10)
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/workout-log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) {
      const newLog = await res.json();
      const exerciseName = exercises.find(ex => ex.id === formData.exerciseId)?.name || 'Unknown';
      setLogs([{ ...newLog, exercise: { name: exerciseName } }, ...logs]);
      setShowForm(false);
      setFormData({
        exerciseId: exercises[0]?.id || '',
        sets: '', reps: '', weight: '', duration: '', notes: '', date: new Date().toISOString().slice(0, 10)
      });
    }
  };

  return (
    <div style={{ maxWidth: '1000px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: 'var(--text-3xl)' }}>Workout Logger</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={20} /> Log Workout
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card-glass" style={{ padding: '24px', marginBottom: '32px' }}>
          <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '16px' }}>Log New Entry</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label className="label">Exercise</label>
              <select required className="input" value={formData.exerciseId} onChange={e => setFormData({...formData, exerciseId: e.target.value})}>
                {exercises.map(ex => (
                  <option key={ex.id} value={ex.id}>{ex.name} ({ex.muscleGroup})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Date</label>
              <input required type="date" className="input" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
            <div>
              <label className="label">Sets</label>
              <input required type="number" min="1" className="input" value={formData.sets} onChange={e => setFormData({...formData, sets: e.target.value})} placeholder="e.g. 3" />
            </div>
            <div>
              <label className="label">Reps</label>
              <input required type="number" min="1" className="input" value={formData.reps} onChange={e => setFormData({...formData, reps: e.target.value})} placeholder="e.g. 12" />
            </div>
            <div>
              <label className="label">Weight (kg) <span style={{ color: 'var(--text-muted)' }}>(Optional)</span></label>
              <input type="number" step="0.5" className="input" value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} placeholder="e.g. 60" />
            </div>
            <div>
              <label className="label">Duration (mins) <span style={{ color: 'var(--text-muted)' }}>(Optional)</span></label>
              <input type="number" className="input" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} placeholder="e.g. 45" />
            </div>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label className="label">Notes</label>
            <input type="text" className="input" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} placeholder="How did it feel?" />
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button type="submit" className="btn btn-primary">Save Entry</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      {logs.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
          <Dumbbell size={48} style={{ margin: '0 auto 16px', opacity: 0.2 }} />
          <h3>No workouts logged</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Click "Log Workout" to start tracking your gains.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {logs.map(log => (
            <div key={log.id} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                  <Calendar size={20} color="var(--primary-light)" />
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-lg)', marginBottom: '4px' }}>{log.exercise.name}</h4>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', display: 'flex', gap: '16px' }}>
                    <span>{new Date(log.date).toLocaleDateString()}</span>
                    <span>{log.sets} sets &times; {log.reps} reps</span>
                    {log.weight && <span>{log.weight} kg</span>}
                  </div>
                </div>
              </div>
              {log.notes && (
                <div style={{ maxWidth: '300px', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', fontStyle: 'italic', background: 'rgba(0,0,0,0.2)', padding: '8px 12px', borderRadius: 'var(--radius-sm)' }}>
                  "{log.notes}"
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
