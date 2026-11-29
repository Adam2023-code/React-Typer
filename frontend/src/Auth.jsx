import React, { useState, useEffect, useRef } from 'react';
import './TypeRacer.css';

function Auth({ setToken }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');

  const usernameRef = useRef(null);

  useEffect(() => {
    if (usernameRef.current) {
      usernameRef.current.focus();
    }
  }, [isLogin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    const endpoint = isLogin
        ? 'http://localhost:4001/api/login'
        : 'http://localhost:4001/api/register';
    
    try {
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username, password }),
        });
        
        const data = await response.json();

          if (isLogin && data.token) {
            sessionStorage.setItem('token', data.token);
            setToken(data.token);
            setMessage('Logged in successfully!');
            console.log('Token successfully saved to sessionStorage!');
          } else if (!isLogin) {
            setToast(data.message || 'User registered successfully!');
            setIsLogin(true);
          }
         else {
          if (data.errors && data.errors.length > 0) {
            const allErrors = data.errors.map(err => err.msg).join(' | ');
            setMessage(allErrors);
          } else {
            setMessage(data.message || 'Something went wrong.');
          }
        }
    } catch (error) {
        console.error('Connection error:', error);
        setMessage('Failed to connect to the server. Is the backend running?');
    } finally {
      // Ensures the button doesn't get stuck spinning.
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!toast) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setToast('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toast]);
  
  return (
    <div className="auth-container"
    style={{
      backgroundColor: '#e0f2fe',
      color: '#0f172a',
      padding: '24px',
      maxWidth: '360px',
      border: '1px solid #bae6fd',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    }}
    >
      {toast && (
        <div 
        className="blue-toast"
        onClick={() => setToast('')}
        style={{cursor: 'pointer'}}
        title="Click to dismiss"
      >
        {toast}
        </div>
      )
    }
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        {message && <p className="auth-message">{message}</p>}



        <form onSubmit={handleSubmit} style={{ marginBottom: '12px' }}>
            <div style = {{ marginBottom: '12px' }}>
                <label>Username: </label>
                <input
                    ref={usernameRef}
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
            </div>
            <div style = {{ marginBottom: '16px'}}>
                <label>Password: </label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap:'12px'}}>
                <button 
                type="submit"
                disabled={loading}
                style={{
                  backgroundColor: '#1d4ed8',
                  color: '#ffffff',
                  padding: '8px 16px',
                  border: 'none',
                  borderRadius: '4px',
                  fontWeight: 'bold',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  opacity: loading ? 0.85 : 1
                }}
                >
                {loading ? (isLogin ? 'Logging in...' : 'Registering...') : (isLogin ? 'Login' : 'Register') }
                </button>

                {loading && <span className="blue-spinner"/>}
                </div>
        </form>

        <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="switch-btn"
            style={{
              backgroundColor: '#1e3a8a',
              color: '#ffffff',
              padding: '8px 16px',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
        >
            {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
        </button>
    </div>
  )
}

export default Auth;