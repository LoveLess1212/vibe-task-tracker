import { Task, AppTab } from '../../types';

/**
 * Filter and sort tasks based on the current view
 */
export const filterAndSortTasks = (
  tasks: Task[],
  filterType: AppTab
): Task[] => {
  const filtered = [...tasks];

  if (filterType === AppTab.TASKS) {
    // Active only, sorted by lastUpdated desc
    return filtered
      .filter((t) => !t.isClosed)
      .sort((a, b) => b.lastUpdated - a.lastUpdated);
  } else {
    // All tasks, sorted by createdAt desc
    return filtered.sort((a, b) => b.createdAt - a.createdAt);
  }
};

/**
 * Calculate task statistics
 */
export const calculateTaskStats = (task: Task) => {
  const usedHours = task.sessions.reduce((acc, s) => acc + s.totalHours, 0);
  const timeLeft = task.allowedHours - usedHours;
  const isOverLimit = timeLeft < 0;

  return {
    usedHours,
    timeLeft,
    isOverLimit,
  };
};
