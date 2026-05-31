import React from 'react';
import '../sidebar.css';

export default function DashboardHome() {
  return (
    <div className="dashboard-home">
      <h2>Dashboard Overview</h2>

      {/* Grid កុងតឺន័រផ្ទុកប្រអប់សរុបទាំង ៥ */}
      <div className="cards-grid">
        
        {/* 1. Total Customers */}
        <div className="summary-card">
          <div className="card-info">
            <div className="card-label">អតិថិជនសរុប</div>
            <div className="card-value">1,245</div>
          </div>
          <div className="card-icon-box card-customers">👥</div>
        </div>

        {/* 2. Total Products */}
        <div className="summary-card">
          <div className="card-info">
            <div className="card-label">ផលិតផលសរុប</div>
            <div className="card-value">842</div>
          </div>
          <div className="card-icon-box card-products">📦</div>
        </div>

        {/* 3. Total Staff */}
        <div className="summary-card">
          <div className="card-info">
            <div className="card-label">បុគ្គលិកសរុប</div>
            <div className="card-value">18</div>
          </div>
          <div className="card-icon-box card-staff">💼</div>
        </div>

        {/* 4. Total Import */}
        <div className="summary-card">
          <div className="card-info">
            <div className="card-label">ការនាំចូលសរុប</div>
            <div className="card-value">150</div>
          </div>
          <div className="card-icon-box card-import">📥</div>
        </div>

        {/* 5. Total Invoice */}
        <div className="summary-card">
          <div className="card-info">
            <div className="card-label">វិក្កយបត្រសរុប</div>
            <div className="card-value">3,420</div>
          </div>
          <div className="card-icon-box card-invoice">🧾</div>
        </div>

      </div>

      {/* អ្នកអាចថែមតារាង ឬក្រាហ្វិកផ្សេងៗពីខាងក្រោមនេះបាននៅថ្ងៃក្រោយ */}
    </div>
  );
}