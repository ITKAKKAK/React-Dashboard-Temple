import React from 'react';
import '../sidebar.css';

export default function EditCustomer({ onClose }) {
  return (
    <div className="form-page-layout">
      {/* ក្បាល Form សម្រាប់ផ្នែក Edit */}
      <div className="form-page-header" style={{ borderLeft: '4px solid #eab308' }}>
        <span className="header-icon">✏️</span>
        <h3>EDIT CUSTOMER INFORMATION DETAILS</h3>
      </div>
      
      {/* ផ្ទៃវាយកែប្រែទិន្នន័យ */}
      <div className="form-page-body">
        
        {/* ជួរឈ្មោះអតិថិជន */}
        <div className="form-input-group">
          <label>CUSTOMER NAME <span className="text-danger">*</span></label>
          <input 
            type="text" 
            defaultValue="សុខ សាន្ត" 
            placeholder="Type customer name here..." 
          />
        </div>

        {/* ជួរចែកជា ២ (ភេទ និង ស្ថានភាព) ស្មើគ្នា */}
        <div className="form-input-row">
          <div className="form-input-group">
            <label>GENDER <span className="text-danger">*</span></label>
            <select defaultValue="ប្រុស">
              <option value="ប្រុស">ប្រុស (Male)</option>
              <option value="ស្រី">ស្រី (Female)</option>
              <option value="ផ្សេងៗ">ផ្សេងៗ (Other)</option>
            </select>
          </div>

          <div className="form-input-group">
            <label>STATUS <span className="text-danger">*</span></label>
            <select defaultValue="Active">
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* ជួរពិពណ៌នា (Description) */}
        <div className="form-input-group" style={{ marginTop: '10px' }}>
          <label>DESCRIPTION / REMARK</label>
          <textarea 
            rows="4" 
            defaultValue="អតិថិជន VIP ប្រចាំហាង"
            placeholder="Type optional customer notes..."
          ></textarea>
        </div>

        {/* ប៊ូតុង Cancel និង Save Changes ផ្នែកខាងក្រោម */}
        <div className="form-page-footer">
          <button className="btn-cancel-page" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-submit-page" style={{ backgroundColor: '#eab308' }} onClick={onClose}>
            ♻️ Update Customer
          </button>
        </div>

      </div>
    </div>
  );
}