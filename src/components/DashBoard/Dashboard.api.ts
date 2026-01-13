import { Task } from '../../types';

export interface DashboardStats {
  activeTasksCount: number;
  totalUsed: number;
  totalAllowed: number;
  chartData: ChartDataPoint[];
}

export interface ChartDataPoint {
  name: string;
  used: number;
  allowed: number;
}

/**
 * Calculate dashboard statistics from tasks
 */
export const calculateDashboardStats = (tasks: Task[]): DashboardStats => {
  const activeTasks = tasks.filter((t) => !t.isClosed);
  const totalUsed = tasks.reduce(
    (sum, t) => sum + t.sessions.reduce((acc, s) => acc + s.totalHours, 0),
    0
  );
  const totalAllowed = tasks.reduce((sum, t) => sum + t.allowedHours, 0);

  const chartData = tasks.slice(0, 10).map((t) => ({
    name: t.name.length > 15 ? t.name.substring(0, 12) + '...' : t.name,
    used: t.sessions.reduce((acc, s) => acc + s.totalHours, 0),
    allowed: t.allowedHours,
  }));

  return {
    activeTasksCount: activeTasks.length,
    totalUsed,
    totalAllowed,
    chartData,
  };
};
