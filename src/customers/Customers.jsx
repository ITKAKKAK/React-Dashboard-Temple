import React, { useState } from 'react';
import CreateCustomer from './CreateCustomer'; // Import ហ្វាយ Form ចូលមក
import '../sidebar.css';
import { Link } from 'react-router-dom';

export default function Customers() {
  // ប្រើ useState សម្រាប់លាក់/បង្ហាញផ្ទាំងបង្កើត Customer
  const [isOpenCreate, setIsOpenCreate] = useState(false);

  return (
    <div className="customer-section">
      
      {/* ផ្នែកខាងលើ៖ ចំណងជើង និង ប៊ូតុង */}
      <div className="customer-header">
        <h2>👥 បញ្ជីឈ្មោះអតិថិជន (Customer List)</h2>
        <Link to="/customer/create" className="add-btn" onClick={() => setIsOpenCreate(true)}>
          ➕ បន្ថែមអតិថិជនថ្មី
        </Link>
      </div>

      {/* ផ្នែកកណ្តាល៖ តារាងបង្ហាញបញ្ជីឈ្មោះដែលមានប៊ូតុង View, Edit, Delete */}
      <div className="table-container">
        <table className="customer-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>ឈ្មោះ (Name)</th>
            
              <th>ភេទ (Gender)</th>
              <th>ស្ថានភាព (Status)</th>
              <th>សកម្មភាព (Actions)</th> {/* ថែម Column សកម្មភាព */}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>C001</td>
              <td style={{ fontWeight: '500' }}>សុខ សាន្ត</td>
              <td>ប្រុស</td>
              <td><span className="status-badge">Active</span></td>
              <td>
                <div className="action-buttons">
                  <button className="btn-view" onClick={() => alert('មើលព័ត៌មាន')}>View</button>
                  <button className="btn-edit" onClick={() => alert('កែប្រែព័ត៌មាន')}>Edit</button>
                  <button className="btn-delete" onClick={() => alert('លុបព័ត៌មាន')}>Delete</button>
                </div>
              </td>
            </tr>
            <tr>
              <td>C002</td>
              <td style={{ fontWeight: '500' }}>ចាន់ ធីដា</td>
              <td>ស្រី</td>
              <td><span className="status-badge">Active</span></td>
              <td>
                <div className="action-buttons">
                  <Link to="/customer/view" className="btn-view" onClick={() => alert('មើលព័ត៌មាន')}>View</Link>
                  <Link to="/customer/edit" className="btn-edit">Edit</Link>
                  <button className="btn-delete" onClick={() => alert('លុបព័ត៌មាន')}>Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* បើ isOpenCreate ពិត (true) វានឹងបង្ហាញផ្ទាំងពីហ្វាយ CreateCustomer.jsx */}
      {isOpenCreate && <CreateCustomer onClose={() => setIsOpenCreate(false)} />}

    </div>
  );
}