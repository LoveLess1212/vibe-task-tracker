export interface TimeSession {
  id: string;
  taskId: string;
  hours: number;
  minutes: number;
  totalHours: number;
  timestamp: number;
  note?: string;
}

export interface Task {
  id: string;
  name: string;
  description?: string;
  workingDays: number;
  allowedHours: number;
  sessions: TimeSession[];
  isClosed: boolean;
  createdAt: number;
  lastUpdated: number; // For sorting by activity
}

export interface LogEntry {
  id: string;
  taskId?: string;
  taskName?: string;
  action:
    | 'TASK_CREATED'
    | 'TASK_UPDATED'
    | 'SESSION_ADDED'
    | 'TASK_CLOSED'
    | 'DATA_IMPORTED'
    | 'TASK_DELETED'
    | 'TASK_REOPENED';
  details: string;
  timestamp: number;
}

export enum AppTab {
  TASKS = 'tasks',
  ALL_TASKS = 'all_tasks',
  HISTORY = 'history',
  DASHBOARD = 'dashboard',
}
