import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const formRef = useRef(null);

  useEffect(() => {
  // Clear any persisted dashboard state on login page load (safety measure)
  localStorage.removeItem('currentPage'); // If you ever add persistence, this clears it
}, []);
  // Clear form inputs on component mount
  useEffect(() => {
    setEmail('');
    setPassword('');
    if (formRef.current) formRef.current.reset();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      console.log('User found:', user); // Debug: Check user object
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      setEmail('');
      setPassword('');
      if (formRef.current) formRef.current.reset(); // Reset DOM
      if (user.role === 'Manager') {
        navigate('/dashboard');
      } else if (user.role === 'Employee') {
        navigate('/employee-dashboard');
      } else {
        alert('Invalid role. Redirecting to default dashboard.');
        navigate('/dashboard');
      }
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="authincation h-100" key="login-form">
      <div className="authincation-content">
        <div className="auth-form">
          <h4 className="text-center mb-4">Sign in your account</h4>
          <form onSubmit={handleLogin} autoComplete="off" ref={formRef}>
            <div className="form-group">
              <label><strong>Email</strong></label>
              <input
                type="email"
                className="form-control"
                placeholder="hello@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="off"
              />
            </div>
            <div className="form-group">
              <label><strong>Password</strong></label>
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
              />
            </div>
            <div className="d-flex justify-content-between align-items-center mt-4 mb-2">
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="basic_checkbox_1" />
                <label className="form-check-label" htmlFor="basic_checkbox_1">Remember me</label>
              </div>
              <a href="/forgot-password" className="text-end">Forgot Password?</a>
            </div>
            <div className="text-center">
              <button type="submit" className="btn btn-primary btn-block">
                Sign me in
              </button>
            </div>
          </form>
          <div className="new-account mt-3">
            <p>
              Don't have an account? <Link to="/">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}