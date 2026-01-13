// Action types for event sourcing
export type TaskAction =
  | TaskCreateAction
  | TaskUpdateAction
  | TaskDeleteAction
  | TaskCloseAction
  | TaskReopenAction
  | SessionAddAction;

export interface TaskCreateAction {
  type: 'TASK_CREATE';
  id: string; // Action ID
  taskId: string;
  timestamp: number;
  payload: {
    name: string;
    workingDays: number;
    description?: string;
  };
}

export interface TaskUpdateAction {
  type: 'TASK_UPDATE';
  id: string;
  taskId: string;
  timestamp: number;
  payload: {
    name?: string;
    workingDays?: number;
    description?: string;
  };
}

export interface TaskDeleteAction {
  type: 'TASK_DELETE';
  id: string;
  taskId: string;
  timestamp: number;
}

export interface TaskCloseAction {
  type: 'TASK_CLOSE';
  id: string;
  taskId: string;
  timestamp: number;
}

export interface TaskReopenAction {
  type: 'TASK_REOPEN';
  id: string;
  taskId: string;
  timestamp: number;
}

export interface SessionAddAction {
  type: 'SESSION_ADD';
  id: string;
  taskId: string;
  timestamp: number;
  payload: {
    sessionId: string;
    hours: number;
    minutes: number;
    note?: string;
  };
}

// Helper function to create actions
export const createAction = {
  taskCreate: (
    taskId: string,
    name: string,
    workingDays: number,
    description?: string
  ): TaskCreateAction => ({
    type: 'TASK_CREATE',
    id: crypto.randomUUID(),
    taskId,
    timestamp: Date.now(),
    payload: { name, workingDays, description },
  }),

  taskUpdate: (
    taskId: string,
    updates: { name?: string; workingDays?: number; description?: string }
  ): TaskUpdateAction => ({
    type: 'TASK_UPDATE',
    id: crypto.randomUUID(),
    taskId,
    timestamp: Date.now(),
    payload: updates,
  }),

  taskDelete: (taskId: string): TaskDeleteAction => ({
    type: 'TASK_DELETE',
    id: crypto.randomUUID(),
    taskId,
    timestamp: Date.now(),
  }),

  taskClose: (taskId: string): TaskCloseAction => ({
    type: 'TASK_CLOSE',
    id: crypto.randomUUID(),
    taskId,
    timestamp: Date.now(),
  }),

  taskReopen: (taskId: string): TaskReopenAction => ({
    type: 'TASK_REOPEN',
    id: crypto.randomUUID(),
    taskId,
    timestamp: Date.now(),
  }),

  sessionAdd: (
    taskId: string,
    sessionId: string,
    hours: number,
    minutes: number,
    note?: string
  ): SessionAddAction => ({
    type: 'SESSION_ADD',
    id: crypto.randomUUID(),
    taskId,
    timestamp: Date.now(),
    payload: { sessionId, hours, minutes, note },
  }),
};
