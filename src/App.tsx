// App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Users from './Users';
import Auctions from './Auctions';
import Bidding from './Bidding';
import Help from './Help';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <nav className="navbar">
        <NavLink to="/" className="brand" aria-label="React Auction home">
          <span className="brand-mark">R</span>
          <span>React Auction</span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/users" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Users</NavLink>
          <NavLink to="/auctions" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Auctions</NavLink>
          <NavLink to="/help" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Help</NavLink>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Users />} />
          <Route path="/users" element={<Users />} />
          <Route path="/auctions" element={<Auctions />} />
          <Route path="/bidding/:auctionId" element={<Bidding />} />
          <Route path="/help" element={<Help />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
