import { useState, useEffect, useCallback } from 'react';
import { Task, LogEntry } from '../types';
import { taskStore } from '../store/TaskStore';
import { createAction } from '../store/actions';
/**
 *
 * @returns
 * @deprecated I've already told AI to refactor this into smaller hooks. Use those instead.
 */
export const useTaskStore = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const refreshState = useCallback(() => {
    const state = taskStore.getCurrentState();
    setTasks(state.tasks);
    setLogs(state.logs);
  }, []);

  useEffect(() => {
    refreshState();
  }, [refreshState]);

  const addTask = (name: string, wd: number) => {
    const taskId = crypto.randomUUID();
    const action = createAction.taskCreate(taskId, name, wd);
    taskStore.dispatch(action);
    refreshState();
  };

  const updateTask = (taskId: string, name: string, wd: number) => {
    const action = createAction.taskUpdate(taskId, { name, workingDays: wd });
    taskStore.dispatch(action);
    refreshState();
  };

  const logTime = (taskId: string, h: number, m: number, note: string) => {
    const sessionId = crypto.randomUUID();
    const action = createAction.sessionAdd(taskId, sessionId, h, m, note);
    taskStore.dispatch(action);
    refreshState();
  };

  const closeTask = (taskId: string) => {
    const action = createAction.taskClose(taskId);
    taskStore.dispatch(action);
    refreshState();
  };

  const reopenTask = (taskId: string) => {
    const action = createAction.taskReopen(taskId);
    taskStore.dispatch(action);
    refreshState();
  };

  const deleteTask = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    if (
      !confirm(
        `Are you sure you want to delete "${task.name}"?\n\nThis will be temporarily stored in session storage in case you change your mind.`
      )
    )
      return;

    taskStore.deleteTask(taskId);
    refreshState();
  };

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

  const importJiraTasks = (importedTasks: { name: string; wd: number }[]) => {
    importedTasks.forEach((it) => {
      const existingTask = tasks.find((t) => t.name === it.name);
      if (existingTask) {
        if (existingTask.isClosed) {
          reopenTask(existingTask.id);
        }
      } else {
        addTask(it.name, it.wd);
      }
    });
  };

  const exportData = () => {
    const data = taskStore.exportData();
    return data;
  };

  const importData = (json: string, mode: 'override' | 'merge'): boolean => {
    const success = taskStore.importData(json, mode);
    if (success) {
      refreshState();
    }
    return success;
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
    tasks,
    logs,
    addTask,
    updateTask,
    logTime,
    closeTask,
    reopenTask,
    deleteTask,
    deleteLog,
    importJiraTasks,
    exportData,
    importData,
    getDeletedTasks,
    restoreDeletedTask,
    refreshState,
  };
};
