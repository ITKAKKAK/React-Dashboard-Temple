import React from 'react';
import '../sidebar.css';

export default function ViewCustomer({ onClose }) {
  // ទិន្នន័យគំរូរបស់អតិថិជន
  const customerData = {
    id: "C001",
    name: "សុខ សាន្ត",
    gender: "ប្រុស", // ឬ "ស្រី"
    status: "Active",
    email: "sok.san@example.com",
    phone: "012 345 678",
    description: "អតិថិជនកម្រិត VIP ដែលតែងតែគាំទ្រផលិតផលរបស់ហាងយើងខ្ញុំតាំងពីចាប់ផ្តើមដំបូង។ មានទំនុកចិត្តខ្ពស់លើសេវាកម្ម។"
  };

  // លក្ខខណ្ឌប្តូររូបភាពទៅតាមភេទ (ប្រុស ឬ ស្រី) ដោយស្វ័យប្រវត្តិ
  const avatarUrl = customerData.gender === "ប្រុស" 
    ? "https://avatar.iran.liara.run/public/boy" 
    : "https://avatar.iran.liara.run/public/girl";

  return (
    <div className="form-page-layout">
      {/* ក្បាលទំព័រ View */}
      <div className="form-page-header" style={{ borderLeft: '4px solid #06b6d4' }}>
        <span className="header-icon">👁️</span>
        <h3>CUSTOMER PROFILE CARD DETAILS</h3>
      </div>
      
      {/* ផ្ទៃតួខ្លួនបំបែកជា ២ ផ្នែក (រូបភាពចំហៀង និង ព័ត៌មានចំហៀង) */}
      <div className="profile-card-container">
        
        {/* ផ្នែកខាងឆ្វេង៖ រូបភាព និង ព័ត៌មានគោល */}
        <div className="profile-left-panel">
          <div className="avatar-wrapper">
            <img src={avatarUrl} alt="Customer Avatar" className="customer-avatar-img" />
          </div>
          <h4 className="profile-name">{customerData.name}</h4>
          <span className="profile-id-badge">{customerData.id}</span>
          <div style={{ marginTop: '15px' }}>
            <span className={`status-badge ${customerData.status.toLowerCase()}`}>
              {customerData.status}
            </span>
          </div>
        </div>

        {/* ផ្នែកខាងស្តាំ៖ ព័ត៌មានលម្អិតផ្សេងៗ */}
        <div className="profile-right-panel">
          
          <div className="form-input-row">
            <div className="detail-group">
              <span className="detail-label">FULL NAME</span>
              <div className="detail-value-box">{customerData.name}</div>
            </div>
            <div className="detail-group">
              <span className="detail-label">GENDER</span>
              <div className="detail-value-box">{customerData.gender}</div>
            </div>
          </div>

          <div className="form-input-row" style={{ marginTop: '20px' }}>
            <div className="detail-group">
              <span className="detail-label">EMAIL ADDRESS</span>
              <div className="detail-value-box">{customerData.email}</div>
            </div>
            <div className="detail-group">
              <span className="detail-label">PHONE NUMBER</span>
              <div className="detail-value-box">{customerData.phone}</div>
            </div>
          </div>

          <div className="detail-group" style={{ marginTop: '20px' }}>
            <span className="detail-label">DESCRIPTION / REMARK</span>
            <div className="detail-value-textarea">
              {customerData.description}
            </div>
          </div>

          {/* ប៊ូតុង Back */}
          <div className="form-page-footer" style={{ marginTop: '30px', paddingTo: '10px' }}>
            <button className="btn-back-page" onClick={onClose}>
              ⬅️ Back to List
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}