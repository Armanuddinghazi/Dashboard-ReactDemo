import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ icon, title, value, trend, isUp }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="custom-card d-flex flex-column justify-content-between"
    >
      <div className="stat-label text-muted d-flex align-items-center gap-2 mb-2">
        {icon} {title}
      </div>
      <div className="d-flex align-items-baseline mt-2">
        <h3 className="stat-value mb-0">{value}</h3>
        <span className={`stat-trend ms-2 small fw-bold ${isUp ? 'trend-up' : 'trend-down'}`}>
          {isUp ? '↗' : '↘'} {trend}
        </span>
      </div>
    </motion.div>
  );
};

export default StatCard;