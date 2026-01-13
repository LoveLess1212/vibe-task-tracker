import React from 'react';
import { Task } from '../types';

interface OldTaskNotificationProps {
  tasks: Task[];
  onExportAndDelete: () => void;
  onDismiss: () => void;
}

const OldTaskNotification: React.FC<OldTaskNotificationProps> = ({
  tasks,
  onExportAndDelete,
  onDismiss,
}) => {
  if (tasks.length === 0) return null;

  return (
    <div className='fixed bottom-4 right-4 z-50 max-w-md'>
      <div className='bg-white rounded-xl shadow-lg border border-gray-200 p-4'>
        <div className='flex items-start gap-3'>
          <div className='w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0'>
            <span className='text-xl'>🗂️</span>
          </div>
          <div className='flex-1 min-w-0'>
            <h4 className='font-semibold text-gray-900'>Old Tasks Detected</h4>
            <p className='text-sm text-gray-600 mt-1'>
              You have <span className='font-bold'>{tasks.length}</span> task
              {tasks.length > 1 ? 's' : ''} closed for more than 30 days.
            </p>
            <p className='text-xs text-gray-500 mt-2'>
              Would you like to export and delete them to keep your workspace
              clean?
            </p>
          </div>
        </div>

        <div className='flex gap-2 mt-4'>
          <button
            onClick={onDismiss}
            className='flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors'
          >
            Not Now
          </button>
          <button
            onClick={onExportAndDelete}
            className='flex-1 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors'
          >
            Export & Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default OldTaskNotification;
