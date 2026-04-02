import React, { useState } from 'react';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock login - replace with real API later
    console.log('Login attempt:', { username, password });
    alert('Login form works! (Mock - check console)');
  };

  return (
    <div className="login-container">
        <div className="login-card">
          <h2 style={{color: '#e0e1dd', textAlign: 'center', marginBottom: '1.5rem', fontWeight: '800', fontSize: '1.8rem'}}>Login to Smart Course Registration System</h2>
          <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
        <p className="register-link">
          No account? <a href="/register">Register here</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
