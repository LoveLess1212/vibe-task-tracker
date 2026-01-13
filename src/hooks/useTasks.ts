import { useState, useEffect, useCallback } from 'react';
import { Task } from '../types';
import { taskStore } from '../store/TaskStore';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const refreshState = useCallback(() => {
    const state = taskStore.getCurrentState();
    setTasks(state.tasks);
  }, []);

  useEffect(() => {
    refreshState();
  }, [refreshState]);

  return {
    tasks,
    refreshState,
  };
};
