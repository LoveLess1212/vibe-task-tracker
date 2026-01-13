import React from 'react';
import { Task, AppTab } from '../../types';
import { filterAndSortTasks, calculateTaskStats } from './TaskList.api';
import { formatHoursToTime } from '../../utils/time';

interface TaskListProps {
  tasks: Task[];
  filterType: AppTab;
  onLogTime: (id: string) => void;
  onEditTask: (id: string) => void;
  onCloseTask: (id: string) => void;
  onReopenTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  filterType,
  onLogTime,
  onEditTask,
  onCloseTask,
  onReopenTask,
  onDeleteTask,
}) => {
  const displayTasks = React.useMemo(
    () => filterAndSortTasks(tasks, filterType),
    [tasks, filterType]
  );

  if (displayTasks.length === 0) {
    return (
      <div className='bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center'>
        <p className='text-gray-500'>No tasks found in this view.</p>
      </div>
    );
  }

  return (
    <div className='bg-white shadow-sm rounded-xl border overflow-hidden'>
      <div className='overflow-x-auto'>
        <table className='min-w-full divide-y divide-gray-200'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                Task
              </th>
              <th className='px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                Used / Allowed
              </th>
              <th className='px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                Left
              </th>
              <th className='px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                Status
              </th>
              <th className='px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className='bg-white divide-y divide-gray-200'>
            {displayTasks.map((task) => {
              const { usedHours, timeLeft, isOverLimit } =
                calculateTaskStats(task);

              return (
                <tr
                  key={task.id}
                  className={`${
                    task.isClosed ? 'bg-gray-50' : ''
                  } hover:bg-indigo-50/30 transition-colors`}
                >
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='text-sm font-medium text-gray-900'>
                      {task.name}
                    </div>
                    {task.description && (
                      <div className='text-xs text-gray-500 mt-1 max-w-xs truncate'>
                        {task.description}
                      </div>
                    )}
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                    <span className='font-semibold text-gray-900'>
                      {formatHoursToTime(usedHours)}
                    </span>
                    <span className='mx-1'>/</span>
                    <span>{formatHoursToTime(task.allowedHours)}</span>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap text-sm'>
                    <span
                      className={`font-semibold ${
                        isOverLimit ? 'text-red-600' : 'text-green-600'
                      }`}
                    >
                      {isOverLimit ? '-' : ''}
                      {formatHoursToTime(Math.abs(timeLeft))}
                    </span>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-full ${
                        task.isClosed
                          ? 'bg-gray-200 text-gray-600'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {task.isClosed ? 'Closed' : 'Active'}
                    </span>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap text-right text-sm font-medium'>
                    <div className='flex justify-end gap-3'>
                      {!task.isClosed ? (
                        <>
                          <button
                            onClick={() => onLogTime(task.id)}
                            className='text-indigo-600 hover:text-indigo-900'
                          >
                            Log
                          </button>
                          <button
                            onClick={() => onEditTask(task.id)}
                            className='text-indigo-400 hover:text-indigo-600'
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => onCloseTask(task.id)}
                            className='text-gray-500 hover:text-gray-700'
                          >
                            Close
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => onReopenTask(task.id)}
                          className='text-green-600 hover:text-green-800'
                        >
                          Re-open
                        </button>
                      )}
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className='text-red-400 hover:text-red-600'
                      >
                        Del
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskList;
