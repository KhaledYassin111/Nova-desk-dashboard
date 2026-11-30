import { useState } from 'react';
import { ArrowRight, LayoutDashboard, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';

const readUsers = () => { try { return JSON.parse(localStorage.getItem('novadesk-accounts') || '[]'); } catch { return []; } };
export function AuthScreen() {
  // ad
  const { setUser } = useAppContext();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState('');
  const submit = (event) => {
    event.preventDefault(); setError('');
    const accounts = readUsers(); const normalized = email.trim().toLowerCase();
    if (mode === 'signup') {
      if (password.length < 6) return setError('Password must be at least 6 characters.');
      if (accounts.some(account => account.email === normalized)) return setError('This email already has an account. Please sign in.');
      const account = { name: name.trim(), email: normalized, password };
      localStorage.setItem('novadesk-accounts', JSON.stringify([...accounts, account])); setUser({ name: account.name, email: account.email });
    } else {
      const account = accounts.find(item => item.email === normalized && item.password === password);
      if (!account) return setError('Email or password is incorrect. Create an account if this is your first visit.');
      setUser({ name: account.name, email: account.email });
    }
  };
  return <main className="auth-screen"><div className="auth-brand"><span className="auth-logo"><LayoutDashboard size={25} /></span><strong>NovaDesk</strong></div><section className="auth-card"><div className="auth-card-icon"><LayoutDashboard size={25} /></div><p className="eyebrow">YOUR WORKSPACE</p><h1>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1><p className="auth-subtitle">{mode === 'login' ? 'Sign in to continue to your dashboard.' : 'Set up your personal NovaDesk workspace.'}</p>
    <form onSubmit={submit} className="auth-form">{mode === 'signup' && <label>Full name<div className="auth-input"><UserRound size={18} /><input required value={name} onChange={e => setName(e.target.value)} placeholder="Your name" /></div></label>}<label>Email address<div className="auth-input"><Mail size={18} /><input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></div></label><label>Password<div className="auth-input"><LockKeyhole size={18} /><input required type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 6 characters" minLength={6} /></div></label>{error && <p className="auth-error">{error}</p>}<button className="primary-button auth-submit" type="submit">{mode === 'login' ? 'Sign in' : 'Create account'} <ArrowRight size={17} /></button></form>
    <p className="auth-switch">{mode === 'login' ? "Don't have an account?" : 'Already have an account?'} <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }}>{mode === 'login' ? 'Create account' : 'Sign in'}</button></p><p className="auth-note">Your account is stored locally in this browser for this demo.</p></section><span className="auth-footer">© 2026 NovaDesk · Workspace dashboard</span></main>;
}
