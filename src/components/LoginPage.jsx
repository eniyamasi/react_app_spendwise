import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    if (isSignup) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) setError(error.message);
      else setMessage('Signup successful! Please check your email to confirm.');
    } else {
      const { error, data } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message);
      else {
        // Get user id
        const { data: userData, error: userError } = await supabase.auth.getUser();
        if (userError || !userData?.user) {
          setError('User not found.');
          setLoading(false);
          return;
        }
        const user_id = userData.user.id;
        // Check onboarding status
        const { data: profileData, error: profileError } = await supabase
          .from('user_profiles')
          .select('onboarding_completed')
          .eq('user_id', user_id)
          .single();
        if (profileError || !profileData || !profileData.onboarding_completed) {
          navigate('/onboarding');
        } else {
          navigate('/home');
        }
      }
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Segoe UI, sans-serif',
      position: 'relative'
    }}>
      {/* Theme Toggle - Top Right */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        zIndex: 10
      }}>
        <ThemeToggle size="medium" variant="icon" />
      </div>
      
      {/* Temporary Debug Element */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        background: 'var(--bg-card)',
        padding: '8px 12px',
        borderRadius: '8px',
        fontSize: '12px',
        color: 'var(--text)',
        border: '1px solid var(--nav-border)',
        zIndex: 10
      }}>
        Test: Background should change
      </div>
      
      <div style={{
        background: 'var(--bg-card)',
        padding: '2.5rem 2rem',
        borderRadius: '1.5rem',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        width: 350,
        maxWidth: '90vw',
        textAlign: 'center',
        position: 'relative',
        border: '1px solid var(--nav-border)'
      }}>
        <div style={{
          background: 'linear-gradient(90deg, var(--button-primary) 0%, var(--button-primary-hover) 100%)',
          borderRadius: '50%',
          width: 60,
          height: 60,
          margin: '0 auto 1.5rem auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--button-text)',
          fontSize: 32,
          boxShadow: '0 2px 8px rgba(102,126,234,0.2)'
        }}>
          <span role="img" aria-label="lock">🔒</span>
        </div>
        <h2 style={{ marginBottom: 8, color: 'var(--text)', letterSpacing: 1 }}>
          {isSignup ? 'Create Account' : 'Welcome Back'}
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24, fontSize: 15 }}>
          {isSignup ? 'Sign up to get started!' : 'Login to your account'}
        </p>
        <form onSubmit={handleAuth}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px 14px',
              marginBottom: 16,
              borderRadius: 8,
              border: '1px solid var(--nav-border)',
              fontSize: 15,
              outline: 'none',
              transition: 'border 0.2s',
              background: 'var(--input-bg)',
              color: 'var(--text)'
            }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px 14px',
              marginBottom: 16,
              borderRadius: 8,
              border: '1px solid var(--nav-border)',
              fontSize: 15,
              outline: 'none',
              transition: 'border 0.2s',
              background: 'var(--input-bg)',
              color: 'var(--text)'
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px 0',
              borderRadius: 8,
              border: 'none',
              background: 'linear-gradient(90deg, var(--button-primary) 0%, var(--button-primary-hover) 100%)',
              color: 'var(--button-text)',
              fontWeight: 600,
              fontSize: 16,
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: '0 2px 8px rgba(102,126,234,0.1)',
              marginBottom: 10,
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(-1px)';
                e.target.style.boxShadow = '0 4px 12px rgba(102,126,234,0.2)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 2px 8px rgba(102,126,234,0.1)';
              }
            }}
          >
            {loading
              ? (isSignup ? 'Signing up...' : 'Logging in...')
              : (isSignup ? 'Sign Up' : 'Login')}
          </button>
        </form>
        <button
          type="button"
          onClick={() => { setIsSignup(!isSignup); setError(''); setMessage(''); }}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--primary)',
            cursor: 'pointer',
            fontWeight: 500,
            fontSize: 15,
            marginTop: 6,
            marginBottom: 10,
            textDecoration: 'underline'
          }}
        >
          {isSignup ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
        </button>
        {error && <div style={{ color: '#e53e3e', marginTop: 10, fontSize: 14 }}>{error}</div>}
        {message && <div style={{ color: '#38a169', marginTop: 10, fontSize: 14 }}>{message}</div>}
        <div style={{ marginTop: 24, color: 'var(--text-muted)', fontSize: 13 }}>
          <span role="img" aria-label="sparkles">✨</span> AI Insights &nbsp;
          <span role="img" aria-label="chart">📈</span> Smart Analytics &nbsp;
          <span role="img" aria-label="lock">🔒</span> Secure
        </div>
      </div>
    </div>
  );
}

export default LoginPage;