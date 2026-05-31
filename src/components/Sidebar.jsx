import React from 'react';
import { Link } from 'react-router-dom';
import '../sidebar.css'; // ធានាថា Path ទៅរកហ្វាយ CSS ត្រឹមត្រូវ

export default function Sidebar() {
  return (
    <div className="sidebar">
      <ul className="sidebar-menu">
        <li>
          <Link to="/dashboard">
            <span className="icon">🏠</span>
            <span className="text">Dashboard</span>
          </Link>
        </li>
        <li>
          <Link to="/customer">
            <span className="icon">🏠</span>
            <span className="text">Customers</span>
          </Link>
        </li>
        <li>
          <Link to="/analytics">
            <span className="icon">📊</span>
            <span className="text">ទិន្នន័យ (Analytics)</span>
          </Link>
        </li>
        <li>
          <Link to="/products">
            <span className="icon">📦</span>
            <span className="text">ផលិតផល</span>
          </Link>
        </li>
        <li>
          <Link to="/settings">
            <span className="icon">⚙️</span>
            <span className="text">ការកំណត់</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}