import React from 'react';
import { AppTab } from '../types';
import TasksPage from '../pages/TasksPage';
import HistoryPage from '../pages/HistoryPage';
import DashboardPage from '../pages/DashboardPage';

interface RouterProps {
  activeTab: AppTab;
}

const Router: React.FC<RouterProps> = ({ activeTab }) => {
  switch (activeTab) {
    case AppTab.TASKS:
      return <TasksPage filterType={AppTab.TASKS} />;
    case AppTab.ALL_TASKS:
      return <TasksPage filterType={AppTab.ALL_TASKS} />;
    case AppTab.HISTORY:
      return <HistoryPage />;
    case AppTab.DASHBOARD:
      return <DashboardPage />;
    default:
      return <TasksPage filterType={AppTab.TASKS} />;
  }
};

export default Router;
