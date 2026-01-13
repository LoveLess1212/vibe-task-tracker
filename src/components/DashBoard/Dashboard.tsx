import React, { useMemo } from 'react';
import { Task } from '../../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { calculateDashboardStats } from './Dashboard.api';

interface DashboardProps {
  tasks: Task[];
}

const Dashboard: React.FC<DashboardProps> = ({ tasks }) => {
  const stats = useMemo(() => calculateDashboardStats(tasks), [tasks]);

  if (tasks.length === 0) {
    return (
      <div className='bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center'>
        <p className='text-gray-500'>
          Dashboard will be available once you add tasks.
        </p>
      </div>
    );
  }

  return (
    <div className='space-y-8'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        <div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100'>
          <p className='text-sm font-medium text-gray-500 mb-1'>Active Tasks</p>
          <p className='text-3xl font-bold text-gray-900'>
            {stats.activeTasksCount}
          </p>
        </div>
        <div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100'>
          <p className='text-sm font-medium text-gray-500 mb-1'>
            Total Hours Used
          </p>
          <p className='text-3xl font-bold text-indigo-600'>
            {stats.totalUsed.toFixed(1)}h
          </p>
        </div>
        <div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100'>
          <p className='text-sm font-medium text-gray-500 mb-1'>
            Time Utilization
          </p>
          <p className='text-3xl font-bold text-gray-900'>
            {stats.totalAllowed > 0
              ? Math.round((stats.totalUsed / stats.totalAllowed) * 100)
              : 0}
            %
          </p>
        </div>
      </div>

      <div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96'>
        <h3 className='text-lg font-bold text-gray-900 mb-6'>
          Time Consumption vs Allowance
        </h3>
        <ResponsiveContainer width='100%' height='100%'>
          <BarChart
            data={stats.chartData}
            margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray='3 3' vertical={false} />
            <XAxis
              dataKey='name'
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
              label={{ value: 'Hours', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              cursor={{ fill: '#F3F4F6' }}
              contentStyle={{
                borderRadius: '8px',
                border: 'none',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Bar
              dataKey='used'
              fill='#4F46E5'
              radius={[4, 4, 0, 0]}
              barSize={24}
              name='Used Hours'
            />
            <Bar
              dataKey='allowed'
              fill='#E0E7FF'
              radius={[4, 4, 0, 0]}
              barSize={24}
              name='Allowed Hours'
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
