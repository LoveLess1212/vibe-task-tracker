import React from 'react';
import Dashboard from '../components/DashBoard/Dashboard';
import { useTasks } from '../hooks/useTasks';

const DashboardPage: React.FC = () => {
  const { tasks } = useTasks();

  return <Dashboard tasks={tasks} />;
};

export default DashboardPage;
