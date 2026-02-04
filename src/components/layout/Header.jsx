import React from 'react';
import { FaBars } from 'react-icons/fa'; 

const Header = ({toggleMobileSidebar}) => {
  return (
    <div className="top-header fade-in-up">
     <div className='d-flex align-items-center'>
      <button className="mobile-menu-btn" onClick={toggleMobileSidebar}>
          <FaBars size={20} />
        </button>
       <h2 style={{ fontWeight: 700, color: '#1e293b' }}>Dashboard</h2>
       </div>
      <div className="d-flex gap-3">
         <button className="btn btn-white border bg-white shadow-sm d-flex align-items-center gap-2">
            📅 Time period: <b>Last 12 Days</b>
         </button>
      </div>
    </div>
  );
};

export default Header;