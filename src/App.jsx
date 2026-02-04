import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Header from './components/layout/Header';

function App() {
  const [collapsed, setCollapsed] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false); 

  // Desktop Toggle
  const toggleSidebar = () => setCollapsed(!collapsed);

  // Mobile Toggle
  const toggleMobileSidebar = () => setMobileOpen(!mobileOpen);

  return (
    <div className="dashboard-container">
      <div 
        className={`mobile-overlay ${mobileOpen ? 'show' : ''}`} 
        onClick={() => setMobileOpen(false)}
      ></div>

      <div className={`sidebar-wrapper ${mobileOpen ? 'mobile-open' : ''}`}>
         <Sidebar 
            collapsed={collapsed} 
            toggleSidebar={toggleSidebar} 
            className={mobileOpen ? 'mobile-open' : ''} 
         />
      </div>
      {/* <Sidebar collapsed={collapsed} toggleSidebar={() => setCollapsed(!collapsed)} /> */}

      <style>{`
        .sidebar { transform: ${mobileOpen ? 'translateX(0)' : ''}; }
        @media (min-width: 993px) {
           .sidebar { transform: none !important; }
        }
      `}</style>
      
      <div className={`main-content ${collapsed ? 'expanded' : ''}`}>
        {/* Pass toggle function to Header */}
        <div className="container-fluid p-0">
           <Header toggleMobileSidebar={toggleMobileSidebar} />
           
           {/* Dashboard Content without Header inside it (Refactored) */}
           <Dashboard /> 
        </div>
      </div>
      {/* <div className={`main-content ${collapsed ? 'expanded' : ''}`}>
        <Dashboard />
      </div> */}
    </div>
  );
}

export default App;