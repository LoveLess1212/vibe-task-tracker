import React, { useState } from 'react';
import { AppTab } from '../types';
import TaskList from '../components/TaskList/TaskList';
import AddTaskModal from '../components/AddTaskModal';
import EditTaskModal from '../components/EditTaskModal';
import LogTimeModal from '../components/LogTimeModal';
import ImportSchemaModal from '../components/ImportSchemaModal';
import { parseJiraJson, exportTaskData } from '../../App.api';
import { useTaskOperations } from '../hooks/useTaskOperations';
import { useTimeLogging } from '../hooks/useTimeLogging';
import { useTaskImportExport } from '../hooks/useTaskImportExport';
import { downloadJsonFile, createDateFilename } from '../utils/file.api';

interface TasksPageProps {
  filterType: AppTab;
}

const TasksPage: React.FC<TasksPageProps> = ({ filterType }) => {
  const { tasks, addTask, updateTask, closeTask, reopenTask, deleteTask } =
    useTaskOperations();
  const { logTime } = useTimeLogging();
  const { importJiraTasks, exportData, importData } = useTaskImportExport();

  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [isLogTimeOpen, setIsLogTimeOpen] = useState(false);
  const [isEditTaskOpen, setIsEditTaskOpen] = useState(false);
  const [isImportSchemaOpen, setIsImportSchemaOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const handleJiraImport = () => {
    const json = prompt('Paste your Jira JSON payload here');
    if (json) {
      const parsed = parseJiraJson(json);
      if (parsed) {
        importJiraTasks(parsed);
      } else {
        alert('Invalid JSON');
      }
    }
  };

  const handleAddTask = (name: string, wd: number, description?: string) => {
    addTask(name, wd, description);
    setIsAddTaskOpen(false);
  };

  const handleUpdateTask = (
    taskId: string,
    name: string,
    wd: number,
    description?: string
  ) => {
    updateTask(taskId, name, wd, description);
    setIsEditTaskOpen(false);
  };

  const handleLogTime = (
    taskId: string,
    h: number,
    m: number,
    note: string
  ) => {
    logTime(taskId, h, m, note);
    setIsLogTimeOpen(false);
  };

  const handleExportSchema = () => {
    const data = exportData();
    const filename = createDateFilename('zentask-backup');
    downloadJsonFile(data, filename);
  };

  const handleSchemaImport = (json: string, mode: 'override' | 'soft') => {
    const success = importData(
      json,
      mode === 'override' ? 'override' : 'merge'
    );
    if (success) {
      setIsImportSchemaOpen(false);
    } else {
      alert('Error importing schema: Invalid format.');
    }
  };

  return (
    <div className='space-y-6'>
      <div className='flex justify-between items-end'>
        <div>
          <h2 className='text-2xl font-bold text-gray-900'>
            {filterType === AppTab.TASKS ? 'Active Tasks' : 'Task Archive'}
          </h2>
          <p className='text-gray-500'>
            {filterType === AppTab.TASKS
              ? 'Sorted by last updated activity.'
              : 'All tasks sorted by creation date.'}
          </p>
        </div>
        <div className='flex gap-2'>
          <button
            onClick={handleJiraImport}
            className='bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors'
          >
            Import Jira
          </button>
          <button
            onClick={() => setIsAddTaskOpen(true)}
            className='bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 shadow-sm transition-colors'
          >
            + New Task
          </button>
        </div>
      </div>

      <TaskList
        tasks={tasks}
        filterType={filterType}
        onLogTime={(id) => {
          setSelectedTaskId(id);
          setIsLogTimeOpen(true);
        }}
        onEditTask={(id) => {
          setSelectedTaskId(id);
          setIsEditTaskOpen(true);
        }}
        onCloseTask={closeTask}
        onReopenTask={reopenTask}
        onDeleteTask={deleteTask}
      />

      {filterType === AppTab.ALL_TASKS && (
        <div className='mt-12 pt-8 border-t border-gray-200'>
          <div className='flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-white rounded-2xl border border-gray-100 shadow-sm'>
            <div>
              <h3 className='text-lg font-bold text-gray-900'>
                Database Maintenance
              </h3>
              <p className='text-sm text-gray-500 mt-1'>
                Export your data for backup or import a full schema from another
                device.
              </p>
            </div>
            <div className='flex gap-4 w-full md:w-auto'>
              <button
                onClick={() => setIsImportSchemaOpen(true)}
                className='flex-1 md:flex-none px-6 py-2 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors'
              >
                Import Schema
              </button>
              <button
                onClick={handleExportSchema}
                className='flex-1 md:flex-none px-6 py-2 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-xl font-semibold hover:bg-indigo-100 transition-colors'
              >
                Export Schema
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {isAddTaskOpen && (
        <AddTaskModal
          onClose={() => setIsAddTaskOpen(false)}
          onAdd={handleAddTask}
        />
      )}
      {isImportSchemaOpen && (
        <ImportSchemaModal
          onClose={() => setIsImportSchemaOpen(false)}
          onImport={handleSchemaImport}
        />
      )}
      {isEditTaskOpen && selectedTaskId && (
        <EditTaskModal
          task={tasks.find((t) => t.id === selectedTaskId)!}
          onClose={() => setIsEditTaskOpen(false)}
          onUpdate={handleUpdateTask}
        />
      )}
      {isLogTimeOpen && selectedTaskId && (
        <LogTimeModal
          task={tasks.find((t) => t.id === selectedTaskId)!}
          onClose={() => setIsLogTimeOpen(false)}
          onLog={handleLogTime}
        />
      )}
    </div>
  );
};

export default TasksPage;
