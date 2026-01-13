import React from 'react';
import { DeletedTaskData } from '../store/TaskStore';

interface DeletedTasksProps {
  deletedTasks: DeletedTaskData[];
  onRestore: (taskId: string) => void;
}

const DeletedTasks: React.FC<DeletedTasksProps> = ({
  deletedTasks,
  onRestore,
}) => {
  if (deletedTasks.length === 0) {
    return null;
  }

  return (
    <div className='mt-8 p-6 bg-amber-50 border border-amber-200 rounded-xl'>
      <div className='flex items-center gap-2 mb-4'>
        <svg
          className='w-5 h-5 text-amber-600'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
          />
        </svg>
        <h3 className='text-lg font-bold text-amber-900'>
          Deleted Tasks (Session Storage)
        </h3>
      </div>
      <p className='text-sm text-amber-700 mb-4'>
        These tasks were recently deleted and are temporarily stored. They will
        be permanently removed when you close this browser tab.
      </p>
      <div className='space-y-3'>
        {deletedTasks.map((deleted) => (
          <div
            key={deleted.task.id}
            className='flex items-center justify-between bg-white p-4 rounded-lg border border-amber-200'
          >
            <div className='flex-1'>
              <h4 className='font-semibold text-gray-900'>
                {deleted.task.name}
              </h4>
              <p className='text-sm text-gray-500'>
                Deleted {new Date(deleted.deletedAt).toLocaleString()}
              </p>
              <p className='text-xs text-gray-400 mt-1'>
                {deleted.task.sessions.length} session(s) •{' '}
                {deleted.task.sessions
                  .reduce((sum, s) => sum + s.totalHours, 0)
                  .toFixed(1)}
                h logged
              </p>
            </div>
            <button
              onClick={() => onRestore(deleted.task.id)}
              className='px-4 py-2 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-colors'
            >
              Restore
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeletedTasks;
