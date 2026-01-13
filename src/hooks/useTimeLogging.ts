import { taskStore } from '../store/TaskStore';
import { createAction } from '../store/actions';
import { useTasks } from './useTasks';

export const useTimeLogging = () => {
  const { refreshState } = useTasks();

  const logTime = (taskId: string, h: number, m: number, note: string) => {
    const sessionId = crypto.randomUUID();
    const action = createAction.sessionAdd(taskId, sessionId, h, m, note);
    taskStore.dispatch(action);
    refreshState();
  };

  return {
    logTime,
  };
};
