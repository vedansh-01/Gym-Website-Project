"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import styles from '../auth.module.css';

const CITIES = [
  'Mumbai', 'Delhi', 'Bengaluru', 'Pune', 
  'Hyderabad', 'Chennai', 'Ahmedabad', 'Kolkata', 'Gurugram'
];

export default function RegisterPage() {
  const router = useRouter();
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    city: CITIES[0],
  });

  const [validation, setValidation] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name in validation) {
      setValidation({ ...validation, [e.target.name]: '' });
    }
    setError('');
  };

  const validate = () => {
    let isValid = true;
    const newValidation = { name: '', email: '', password: '' };

    if (!formData.name.trim()) {
      newValidation.name = 'Name is required';
      isValid = false;
    } else if (formData.name.length < 2) {
      newValidation.name = 'Name must be at least 2 characters';
      isValid = false;
    }

    if (!formData.email) {
      newValidation.email = 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newValidation.email = 'Invalid email address';
      isValid = false;
    }

    if (!formData.password) {
      newValidation.password = 'Password is required';
      isValid = false;
    } else if (formData.password.length < 6) {
      newValidation.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setValidation(newValidation);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Registration failed');
        setIsLoading(false);
      } else {
        router.push('/login?registered=true');
      }
    } catch (err) {
      setError('An unexpected error occurred');
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h1>Create Account</h1>
        <p>Join India's most premium fitness network</p>
      </div>

      {error && (
        <div className={styles.generalError}>
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card-glass" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        <div className="form-group">
          <label htmlFor="name" className="label">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            className="input"
            value={formData.name}
            onChange={handleChange}
            disabled={isLoading}
          />
          {validation.name && <span className={styles.errorText}>{validation.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="label">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className="input"
            value={formData.email}
            onChange={handleChange}
            disabled={isLoading}
          />
          {validation.email && <span className={styles.errorText}>{validation.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="password" className="label">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Min 6 characters"
            className="input"
            value={formData.password}
            onChange={handleChange}
            disabled={isLoading}
          />
          {validation.password && <span className={styles.errorText}>{validation.password}</span>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label htmlFor="phone" className="label">Phone (Optional)</label>
            <input
              id="phone"
              name="phone"
              type="text"
              placeholder="+91..."
              className="input"
              value={formData.phone}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="city" className="label">City</label>
            <select
              id="city"
              name="city"
              className="input"
              value={formData.city}
              onChange={handleChange}
              disabled={isLoading}
              style={{ appearance: 'none', background: 'rgba(255,255,255,0.05)' }}
            >
              {CITIES.map(city => (
                <option key={city} value={city} style={{ color: '#000' }}>{city}</option>
              ))}
            </select>
          </div>
        </div>

        <button 
          type="submit" 
          className="btn btn-primary btn-full" 
          style={{ marginTop: '8px' }}
          disabled={isLoading}
        >
          {isLoading ? <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} /> : 'Sign Up'}
        </button>
      </form>

      <div className={styles.authLink}>
        Already have an account? 
        <Link href="/login">Sign in here</Link>
      </div>
    </div>
  );
}
