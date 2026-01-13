import { taskStore } from '../store/TaskStore';
import { createAction } from '../store/actions';
import { useTasks } from './useTasks';

export const useTaskOperations = () => {
  const { tasks, refreshState } = useTasks();

  const addTask = (name: string, wd: number, description?: string) => {
    const taskId = crypto.randomUUID();
    const action = createAction.taskCreate(taskId, name, wd, description);
    taskStore.dispatch(action);
    refreshState();
  };

  const updateTask = (
    taskId: string,
    name: string,
    wd: number,
    description?: string
  ) => {
    const action = createAction.taskUpdate(taskId, {
      name,
      workingDays: wd,
      description,
    });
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

  return {
    tasks,
    addTask,
    updateTask,
    closeTask,
    reopenTask,
    deleteTask,
  };
};
