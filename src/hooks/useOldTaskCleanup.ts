import { useEffect, useState } from 'react';
import { taskStore } from '../store/TaskStore';
import { Task } from '../types';
import { downloadJsonFile, createDateFilename } from '../utils/file.api';

/**
 * Hook to check for old closed tasks and notify user
 */
export const useOldTaskCleanup = (enabled: boolean = true) => {
  const [oldTasks, setOldTasks] = useState<Task[]>([]);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    // Check for old tasks on mount and every hour
    const checkOldTasks = () => {
      const tasks = taskStore.getOldClosedTasks();
      if (tasks.length > 0) {
        setOldTasks(tasks);
        setShowNotification(true);
      }
    };

    checkOldTasks();
    const interval = setInterval(checkOldTasks, 60 * 60 * 1000); // Check every hour

    return () => clearInterval(interval);
  }, [enabled]);

  const dismissNotification = () => {
    setShowNotification(false);
  };

  const exportAndDelete = () => {
    // Export old tasks
    const exportData = {
      tasks: oldTasks,
      exportedAt: Date.now(),
      reason: 'Automatic cleanup - tasks closed >30 days',
    };

    const filename = createDateFilename('zentask-archived');
    downloadJsonFile(JSON.stringify(exportData, null, 2), filename);

    // Delete tasks
    oldTasks.forEach((task) => {
      taskStore.deleteTask(task.id);
    });

    setOldTasks([]);
    setShowNotification(false);
  };

  return {
    oldTasks,
    showNotification,
    dismissNotification,
    exportAndDelete,
  };
};
