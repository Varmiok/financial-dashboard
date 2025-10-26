import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const data = [
  { name: 'Koszty', value: 40000 },
  { name: 'Przychody', value: 70000 },
  { name: 'Zysk', value: 30000 },
];
const COLORS = ['#ef4444', '#22c55e', '#3b82f6'];

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard Symulacji Finansowej</h1>
      <div className="bg-white p-6 rounded-xl shadow-md mb-4">
        <h2 className="text-lg font-semibold mb-2">Wyniki</h2>
        <PieChart width={400} height={300}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
}
