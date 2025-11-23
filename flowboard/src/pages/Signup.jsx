import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Manager');
  const navigate = useNavigate();
  const formRef = useRef(null);

  // Clear form inputs on component mount
  useEffect(() => {
    setUsername('');
    setEmail('');
    setPassword('');
    setRole('Manager');
    if (formRef.current) formRef.current.reset();
  }, []);

  const handleSignup = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const newUser = { username, email, password, role };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    setUsername('');
    setEmail('');
    setPassword('');
    setRole('Manager');
    if (formRef.current) formRef.current.reset(); // Reset DOM
    alert('Signup successful! Please log in.');
    navigate('/login');
  };

  return (
    <div className="authincation" key="signup-form">
      <div className="authincation-content">
        <div className="auth-form">
          <h4 className="text-center mb-4">Sign up your account</h4>
          <form onSubmit={handleSignup} autoComplete="off" ref={formRef}>
            <div className="form-group">
              <label><strong>Username</strong></label>
              <input
                type="text"
                className="form-control"
                placeholder="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="off"
              />
            </div>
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
            <div className="form-group">
              <label><strong>Role</strong></label>
              <select
                className="form-control"
                style={{ width: '100%', boxSizing: 'border-box' }}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="Manager">Manager</option>
                <option value="Employee">Team Member</option>
              </select>
            </div>
            <div className="text-center mt-4">
              <button type="submit" className="btn btn-primary btn-block">
                Sign me up
              </button>
            </div>
          </form>
          <div className="new-account mt-3">
            <p>
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}