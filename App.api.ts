import { Task } from './src/types';
import { taskStore } from './src/store/TaskStore';
import { createAction } from './src/store/actions';
import { downloadJsonFile, createDateFilename } from './src/utils/file.api';

/**
 * Import tasks from Jira JSON payload
 */
export const importJiraTasks = (
  tasks: Task[],
  importedTasks: { name: string; wd: number }[]
): void => {
  importedTasks.forEach((it) => {
    const existingTask = tasks.find((t) => t.name === it.name);
    if (existingTask) {
      // Update if closed
      if (existingTask.isClosed) {
        const action = createAction.taskReopen(existingTask.id);
        taskStore.dispatch(action);
      }
    } else {
      // Create new task
      const taskId = crypto.randomUUID();
      const action = createAction.taskCreate(taskId, it.name, it.wd);
      taskStore.dispatch(action);
    }
  });
};

/**
 * Export task data as JSON file
 */
export const exportTaskData = (): void => {
  const data = taskStore.exportData();
  const filename = createDateFilename('zentask-backup');
  downloadJsonFile(data, filename);
};

/**
 * Import schema data from JSON
 */
export const importSchemaData = (
  json: string,
  mode: 'override' | 'soft'
): boolean => {
  return taskStore.importData(json, mode === 'override' ? 'override' : 'merge');
};

/**
 * Parse Jira JSON from user input
 */
export const parseJiraJson = (
  jsonString: string
): { name: string; wd: number }[] | null => {
  try {
    return JSON.parse(jsonString);
  } catch (e) {
    return null;
  }
};
