import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '1 Jul', gross: 25, revenue: 35 },
  { name: '2 Jul', gross: 28, revenue: 38 },
  { name: '3 Jul', gross: 22, revenue: 45 },
  { name: '4 Jul', gross: 30, revenue: 40 },
  { name: '5 Jul', gross: 35, revenue: 50 },
  { name: '6 Jul', gross: 45, revenue: 55 },
  { name: '7 Jul', gross: 38, revenue: 48 },
  { name: '8 Jul', gross: 25, revenue: 40 },
  { name: '9 Jul', gross: 20, revenue: 30 },
  { name: '10 Jul', gross: 35, revenue: 42 },
];

const SalesBarChart = () => {
  return (
    <div className="custom-card">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold m-0">Product sales</h5>
        <div className="d-flex gap-3 small">
          <span><span className="d-inline-block rounded-circle me-1" style={{width:8, height:8, background:'#4f46e5'}}></span> Gross margin</span>
          <span><span className="d-inline-block rounded-circle me-1" style={{width:8, height:8, background:'#f97316'}}></span> Revenue</span>
        </div>
      </div>
      <div style={{ height: 320, width: '100%' }}>
        <ResponsiveContainer>
          <BarChart data={data} barCategoryGap="20%">
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }} />
            <Bar dataKey="gross" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={12} />
            <Bar dataKey="revenue" fill="#f97316" radius={[4, 4, 0, 0]} barSize={12} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesBarChart;