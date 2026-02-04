import React from 'react';
import StatCard from '../components/cards/StatCard';
import SalesBarChart from '../components/charts/SalesBarChart';
import CategoryPieChart from '../components/charts/CategoryPieChart';
import { FaUsers, FaWallet, FaBox, FaShoppingCart, FaPlus } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Dashboard = () => {
  return (
    <div className="container-fluid p-0">
      
      {/* Stats Row */}
      <div className="row g-4 mb-4 fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="col-xl-3 col-md-6">
          <StatCard icon={<FaUsers />} title="Total customers" value="567,899" trend="2.5%" isUp={true} />
        </div>
        <div className="col-xl-3 col-md-6">
          <StatCard icon={<FaWallet />} title="Total revenue" value="$3,465 M" trend="0.5%" isUp={true} />
        </div>
        <div className="col-xl-3 col-md-6">
          <StatCard icon={<FaBox />} title="Total orders" value="1,136 M" trend="0.2%" isUp={false} />
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="row g-2 h-100">
            <div className="col-8">
               <StatCard icon={<FaShoppingCart />} title="Total returns" value="1,789" trend="0.12%" isUp={true} />
            </div>
            <div className="col-4">
              <motion.div whileHover={{ scale: 1.02 }} className="custom-card add-data-card h-100">
                <FaPlus size={20} className="mb-2 text-muted" />
                <small className="text-muted fw-bold">Add Data</small>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="row g-4 mb-4">
        <div className="col-xl-8 fade-in-up" style={{ animationDelay: '0.2s' }}>
          <SalesBarChart />
        </div>
        <div className="col-xl-4 fade-in-up" style={{ animationDelay: '0.3s' }}>
          <CategoryPieChart />
        </div>
      </div>

      {/* Country Row (Simplified for example) */}
      <div className="row g-4 fade-in-up" style={{ animationDelay: '0.4s' }}>
        <div className="col-12">
          <div className="custom-card">
            <h5 className="fw-bold mb-4">Sales by countries</h5>
            <div className="text-muted text-center py-4 bg-light rounded">
               Interactive Map Component Placeholder
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;