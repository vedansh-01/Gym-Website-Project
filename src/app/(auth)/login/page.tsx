"use client";

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import styles from '../auth.module.css';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [validation, setValidation] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setValidation({ ...validation, [e.target.name]: '' });
    setError('');
  };

  const validate = () => {
    let isValid = true;
    const newValidation = { email: '', password: '' };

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
      const res = await signIn('credentials', {
        redirect: false,
        email: formData.email,
        password: formData.password,
        callbackUrl,
      });

      if (res?.error) {
        setError('Invalid email or password');
        setIsLoading(false);
      } else {
        router.push(callbackUrl);
      }
    } catch (err) {
      setError('An unexpected error occurred');
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h1>Welcome Back</h1>
        <p>Enter your credentials to access your account</p>
      </div>

      {error && (
        <div className={styles.generalError}>
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card-glass" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
            placeholder="••••••••"
            className="input"
            value={formData.password}
            onChange={handleChange}
            disabled={isLoading}
          />
          {validation.password && <span className={styles.errorText}>{validation.password}</span>}
        </div>

        <button 
          type="submit" 
          className="btn btn-primary btn-full" 
          style={{ marginTop: '8px' }}
          disabled={isLoading}
        >
          {isLoading ? <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} /> : 'Sign In'}
        </button>
      </form>

      <div className={styles.authLink}>
        Don't have an account? 
        <Link href="/register">Sign up here</Link>
      </div>
    </div>
  );
}
