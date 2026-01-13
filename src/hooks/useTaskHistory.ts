import { useState, useEffect, useCallback } from 'react';
import { LogEntry } from '../types';
import { taskStore } from '../store/TaskStore';

export const useTaskHistory = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const refreshState = useCallback(() => {
    const state = taskStore.getCurrentState();
    setLogs(state.logs);
  }, []);

  useEffect(() => {
    refreshState();
  }, [refreshState]);

  const deleteLog = (logId: string) => {
    const log = logs.find((l) => l.id === logId);
    if (!log) return;

    if (
      confirm(
        `⚠️ WARNING: Restore to this point?\n\nThis will remove all actions after "${
          log.details
        }" (${new Date(
          log.timestamp
        ).toLocaleString()}).\n\nThis action cannot be undone. Continue?`
      )
    ) {
      taskStore.restoreToTimestamp(log.timestamp);
      refreshState();
    }
  };

  const getDeletedTasks = () => {
    return taskStore.getDeletedTasks();
  };

  const restoreDeletedTask = (taskId: string) => {
    const success = taskStore.undoDelete(taskId);
    if (success) {
      refreshState();
    }
    return success;
  };

  return {
    logs,
    deleteLog,
    getDeletedTasks,
    restoreDeletedTask,
  };
};
