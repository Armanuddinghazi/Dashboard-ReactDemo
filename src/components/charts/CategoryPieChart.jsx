import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Living room', value: 25, color: '#6366f1' },
  { name: 'Office', value: 13, color: '#8b5cf6' },
  { name: 'Kitchen', value: 9, color: '#d946ef' },
  { name: 'Dining room', value: 6, color: '#ec4899' },
  { name: 'Kids', value: 17, color: '#0ea5e9' },
  { name: 'Bedroom', value: 12, color: '#00ca72' },
  { name: 'Bathroom', value: 8, color: '#22c55e' },
];

const CategoryPieChart = () => {
  return (
    <div className="custom-card">
      <h5 className="fw-bold mb-4">Sales by category</h5>
      <div className="row align-items-center">
        <div className="col-6">
          <div style={{ height: 200, width: '100%' }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-6">
          {data.slice(0, 5).map((item, idx) => (
            <div key={idx} className="d-flex justify-content-between align-items-center mb-2 small text-muted">
              <span>
                <span className="d-inline-block rounded-circle me-2" style={{width:8, height:8, background: item.color}}></span>
                {item.name}
              </span>
              <b className="text-dark">{item.value}%</b>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPieChart;