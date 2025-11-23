import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './assets/style.css';
import Signup from './pages/Signup.jsx';
import Home from "./pages/Home";
import Login from './pages/Login.jsx';
import ManagerDashboard from './pages/ManagerDashboard.jsx';

import EmployeeDashboard from './pages/EmployeeDashboard.jsx'; // Added import

// GEIST FONT — FORCE GLOBAL
const geistStyle = document.createElement("style");
geistStyle.innerHTML = `
@import url('https://api.fontshare.com/v2/css?f[]=geist@400,500,700&display=swap');
:root, html, body, * {
  font-family: "Geist", sans-serif !important;
}
`;
document.head.appendChild(geistStyle);


document.head.appendChild(geistStyle);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
<Route path="/Signup" element={<Signup />} />

        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ManagerDashboard />} />
        <Route path="/employee-dashboard" element={<EmployeeDashboard />} /> {/* Added route */}
        <Route path="/profile" element={<div>Profile Page (TBD)</div>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);