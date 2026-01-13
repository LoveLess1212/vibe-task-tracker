import { Task, TimeSession, LogEntry } from '../types';
import { TaskAction, createAction } from './actions';

const STORAGE_KEY = 'zentask_actions_v2';
const SESSION_STORAGE_KEY = 'zentask_deleted_temp';
const HOURS_PER_WD = 8;

export interface StoreState {
  tasks: Task[];
  logs: LogEntry[];
  actions: TaskAction[];
}

export interface DeletedTaskData {
  task: Task;
  actions: TaskAction[];
  deletedAt: number;
}

/**
 * Centralized store manager with event sourcing
 * All state changes go through actions which are stored as single source of truth
 */
export class TaskStore {
  private actions: TaskAction[] = [];
  private deletedTasks: Map<string, DeletedTaskData> = new Map();

  constructor() {
    this.loadFromStorage();
  }

  /**
   * Load actions from localStorage
   */
  private loadFromStorage(): void {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.actions = parsed.actions || [];
      } catch (e) {
        console.error('Failed to load actions', e);
      }
    }

    // Load temporarily deleted tasks from session storage
    const deletedSaved = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (deletedSaved) {
      try {
        const parsed = JSON.parse(deletedSaved);
        this.deletedTasks = new Map(Object.entries(parsed));
      } catch (e) {
        console.error('Failed to load deleted tasks', e);
      }
    }
  }

  /**
   * Save actions to localStorage
   */
  private saveToStorage(): void {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ actions: this.actions })
    );

    // Save deleted tasks to session storage
    const deletedObj = Object.fromEntries(this.deletedTasks);
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(deletedObj));
  }

  /**
   * Get all actions
   */
  getActions(): TaskAction[] {
    return [...this.actions];
  }

  /**
   * Add a new action
   */
  dispatch(action: TaskAction): void {
    this.actions.push(action);
    this.saveToStorage();
  }

  /**
   * Calculate current state by replaying all actions up to a given timestamp
   * If timestamp is not provided, replay all actions
   */
  calculateState(upToTimestamp?: number): StoreState {
    const tasks: Map<string, Task> = new Map();
    const logs: LogEntry[] = [];

    const actionsToReplay = upToTimestamp
      ? this.actions.filter((a) => a.timestamp <= upToTimestamp)
      : this.actions;

    for (const action of actionsToReplay) {
      switch (action.type) {
        case 'TASK_CREATE': {
          const task: Task = {
            id: action.taskId,
            name: action.payload.name,
            description: action.payload.description,
            workingDays: action.payload.workingDays,
            allowedHours: action.payload.workingDays * HOURS_PER_WD,
            sessions: [],
            isClosed: false,
            createdAt: action.timestamp,
            lastUpdated: action.timestamp,
          };
          tasks.set(action.taskId, task);

          logs.push({
            id: action.id,
            taskId: action.taskId,
            taskName: action.payload.name,
            action: 'TASK_CREATED',
            details: `Created task "${action.payload.name}"`,
            timestamp: action.timestamp,
          });
          break;
        }

        case 'TASK_UPDATE': {
          const task = tasks.get(action.taskId);
          if (task) {
            if (action.payload.name) task.name = action.payload.name;
            if (action.payload.description !== undefined) {
              task.description = action.payload.description;
            }
            if (action.payload.workingDays !== undefined) {
              task.workingDays = action.payload.workingDays;
              task.allowedHours = action.payload.workingDays * HOURS_PER_WD;
            }
            task.lastUpdated = action.timestamp;

            logs.push({
              id: action.id,
              taskId: action.taskId,
              taskName: task.name,
              action: 'TASK_UPDATED',
              details: `Updated task "${task.name}"`,
              timestamp: action.timestamp,
            });
          }
          break;
        }

        case 'TASK_DELETE': {
          const task = tasks.get(action.taskId);
          if (task) {
            // Move to deleted (handled separately)
            tasks.delete(action.taskId);

            logs.push({
              id: action.id,
              taskId: action.taskId,
              taskName: task.name,
              action: 'TASK_DELETED',
              details: `Task "${task.name}" deleted`,
              timestamp: action.timestamp,
            });
          }
          break;
        }

        case 'TASK_CLOSE': {
          const task = tasks.get(action.taskId);
          if (task) {
            task.isClosed = true;
            task.lastUpdated = action.timestamp;

            logs.push({
              id: action.id,
              taskId: action.taskId,
              taskName: task.name,
              action: 'TASK_CLOSED',
              details: `Task "${task.name}" closed`,
              timestamp: action.timestamp,
            });
          }
          break;
        }

        case 'TASK_REOPEN': {
          const task = tasks.get(action.taskId);
          if (task) {
            task.isClosed = false;
            task.lastUpdated = action.timestamp;

            logs.push({
              id: action.id,
              taskId: action.taskId,
              taskName: task.name,
              action: 'TASK_REOPENED',
              details: `Task "${task.name}" manually re-opened`,
              timestamp: action.timestamp,
            });
          }
          break;
        }

        case 'SESSION_ADD': {
          const task = tasks.get(action.taskId);
          if (task) {
            const session: TimeSession = {
              id: action.payload.sessionId,
              taskId: action.taskId,
              hours: action.payload.hours,
              minutes: action.payload.minutes,
              totalHours: action.payload.hours + action.payload.minutes / 60,
              timestamp: action.timestamp,
              note: action.payload.note,
            };
            task.sessions.push(session);
            task.lastUpdated = action.timestamp;

            logs.push({
              id: action.id,
              taskId: action.taskId,
              taskName: task.name,
              action: 'SESSION_ADDED',
              details: `Logged ${action.payload.hours}h ${action.payload.minutes}m`,
              timestamp: action.timestamp,
            });
          }
          break;
        }
      }
    }

    return {
      tasks: Array.from(tasks.values()),
      logs: logs.sort((a, b) => b.timestamp - a.timestamp),
      actions: actionsToReplay,
    };
  }

  /**
   * Get current state
   */
  getCurrentState(): StoreState {
    return this.calculateState();
  }

  /**
   * Restore state to a specific timestamp (time machine)
   */
  restoreToTimestamp(timestamp: number): void {
    // Remove all actions after the timestamp
    this.actions = this.actions.filter((a) => a.timestamp <= timestamp);
    this.saveToStorage();
  }

  /**
   * Delete a task and store it in session storage for potential undo
   */
  deleteTask(taskId: string): void {
    const currentState = this.getCurrentState();
    const task = currentState.tasks.find((t) => t.id === taskId);

    if (!task) return;

    // Get all actions related to this task
    const taskActions = this.actions.filter((a) => a.taskId === taskId);

    // Store in session storage for undo
    this.deletedTasks.set(taskId, {
      task,
      actions: taskActions,
      deletedAt: Date.now(),
    });

    // Remove all actions related to this task
    this.actions = this.actions.filter((a) => a.taskId !== taskId);

    // Add delete action to history
    const deleteAction = createAction.taskDelete(taskId);
    this.dispatch(deleteAction);
  }

  /**
   * Restore a deleted task from session storage
   */
  undoDelete(taskId: string): boolean {
    const deleted = this.deletedTasks.get(taskId);
    if (!deleted) return false;

    // Remove the delete action
    this.actions = this.actions.filter(
      (a) => !(a.type === 'TASK_DELETE' && a.taskId === taskId)
    );

    // Restore all task actions
    this.actions.push(...deleted.actions);
    this.actions.sort((a, b) => a.timestamp - b.timestamp);

    // Remove from deleted tasks
    this.deletedTasks.delete(taskId);

    this.saveToStorage();
    return true;
  }

  /**
   * Get list of recently deleted tasks
   */
  getDeletedTasks(): DeletedTaskData[] {
    return Array.from(this.deletedTasks.values());
  }

  /**
   * Check for closed tasks older than 30 days and return them for cleanup
   */
  getOldClosedTasks(): Task[] {
    const state = this.getCurrentState();
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;

    return state.tasks.filter((task) => {
      if (!task.isClosed) return false;

      // Find the last close action for this task
      const closeActions = this.actions
        .filter((a) => a.taskId === task.id && a.type === 'TASK_CLOSE')
        .sort((a, b) => b.timestamp - a.timestamp);

      if (closeActions.length === 0) return false;

      return closeActions[0].timestamp < thirtyDaysAgo;
    });
  }

  /**
   * Export current state and actions for backup
   */
  exportData(): string {
    return JSON.stringify(
      {
        actions: this.actions,
        exportedAt: Date.now(),
        version: 2,
      },
      null,
      2
    );
  }

  /**
   * Import actions from backup
   */
  importData(json: string, mode: 'override' | 'merge'): boolean {
    try {
      const data = JSON.parse(json);
      const importedActions: TaskAction[] = data.actions || [];

      if (mode === 'override') {
        this.actions = importedActions;
      } else {
        // Merge: add actions that don't exist
        const existingIds = new Set(this.actions.map((a) => a.id));
        const newActions = importedActions.filter(
          (a) => !existingIds.has(a.id)
        );
        this.actions.push(...newActions);
        this.actions.sort((a, b) => a.timestamp - b.timestamp);
      }

      this.saveToStorage();
      return true;
    } catch (e) {
      console.error('Failed to import data', e);
      return false;
    }
  }

  /**
   * Clear all deleted tasks from session storage
   */
  clearDeletedTasks(): void {
    this.deletedTasks.clear();
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
  }
}

// Singleton instance
export const taskStore = new TaskStore();
