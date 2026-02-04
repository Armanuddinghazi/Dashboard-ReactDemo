import React from 'react';
import { 
  FaLeaf, FaChevronLeft, FaHome, FaShoppingCart, FaBox, 
  FaChartLine, FaUsers, FaWallet, FaCog, FaMoon 
} from 'react-icons/fa';

const Sidebar = ({ collapsed, toggleSidebar }) => {
  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Logo Section */}
      <div className="logo-area">
        {!collapsed && (
          <div className="logo-text">
            <FaLeaf style={{ color: 'var(--primary-green)' }} /> Flup
          </div>
        )}
        {collapsed && <FaLeaf size={24} style={{ color: 'var(--primary-green)', margin: '0 auto' }} />}
        
        <div className="toggle-btn" onClick={toggleSidebar}>
          <FaChevronLeft size={10} />
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="nav-scrollable">
        <div className="nav-section">
          <div className="nav-label">Marketing</div>
          <div className="nav-item active">
            <FaHome className="nav-icon" /> <span>Dashboard</span>
          </div>
          <div className="nav-item">
            <FaShoppingCart className="nav-icon" /> <span>Marketplace</span>
          </div>
          <div className="nav-item">
            <FaBox className="nav-icon" /> <span>Orders</span>
          </div>
          <div className="nav-item">
            <FaChartLine className="nav-icon" /> <span>Tracking</span>
          </div>
          <div className="nav-item">
            <FaUsers className="nav-icon" /> <span>Customers</span>
          </div>
        </div>

        <div className="nav-section">
          <div className="nav-label">Payments</div>
          <div className="nav-item">
            <FaWallet className="nav-icon" /> <span>Ledger</span>
          </div>
        </div>

        <div className="mt-auto nav-section">
          <div className="nav-item">
            <FaCog className="nav-icon" /> <span>Settings</span>
          </div>
          <div className="nav-item">
            <FaMoon className="nav-icon" /> <span>Dark Mode</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;