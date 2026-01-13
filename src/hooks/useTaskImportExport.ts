import { taskStore } from '../store/TaskStore';
import { useTaskOperations } from './useTaskOperations';
import { useTasks } from './useTasks';

export const useTaskImportExport = () => {
  const { tasks, refreshState } = useTasks();
  const { reopenTask, addTask } = useTaskOperations();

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

  return {
    importJiraTasks,
    exportData,
    importData,
  };
};
