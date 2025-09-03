
import React from 'react';
import type { Result } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ResultsChartProps {
  results: Result[];
}

const COLORS = ['#06b6d4', '#8b5cf6', '#ec4899', '#f97316', '#22c55e'];

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 border border-gray-600 p-2 rounded-md shadow-lg">
          <p className="label text-gray-200">{`${label} : ${payload[0].value} votes`}</p>
        </div>
      );
    }
    return null;
};


const ResultsChart: React.FC<ResultsChartProps> = ({ results }) => {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-6 w-full h-96">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6 text-center">Live Poll Results</h2>
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={results} margin={{ top: 5, right: 20, left: -10, bottom: 40 }}>
                <XAxis dataKey="label" angle={-45} textAnchor="end" height={60} stroke="#9ca3af" tick={{ fill: '#d1d5db' }}/>
                <YAxis stroke="#9ca3af" tick={{ fill: '#d1d5db' }}/>
                <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(107, 114, 128, 0.2)'}}/>
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {results.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    </div>
  );
};

export default ResultsChart;
