import React from 'react'
import { BrowserRouter , Link, Routes, Route} from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Sidebar from './components/sidebar'
import Customers from './customers/Customers'
import EditCustomer from './customers/EditCustomer'
import DashboardHome from './customers/DashboardHome'
import CreateCustomer from './customers/CreateCustomer'
import ViewCustomer from './customers/ViewCustomer'
function App() {
  return (
    <BrowserRouter>
     <div className="dashboard-container">
       {/* // top navbar */}
        <nav className="top-navbar">
          <div className="navbar-brand">
            <h3>My Dashboard</h3>
          </div>
          <button className="logout-btn" onClick={() => alert("អ្នកបានចាកចេញពីប្រព័ន្ធ!")}>
            ចាកចេញ (Logout)
          </button>
        </nav>

        <div className="main-body">
          
          <Sidebar />

            <Routes>
              <Route path="/dashboard" element={<DashboardHome />} /> {/* កែសម្រួលជួរនេះ */}
              <Route path="/" element={<Home />} />
              <Route path="/customer" element={<Customers />} /> 
              <Route path="/customer/create" element={<CreateCustomer />} />
              <Route path="/customer/edit" element={<EditCustomer />} />
              <Route path="/customer/view" element={<ViewCustomer />} />
              <Route path="/settings" element={<h2>ទំព័រការកំណត់ (Settings)</h2>} />
            </Routes>

        </div>

      </div>
    
    </BrowserRouter>
  )
}

export default App
