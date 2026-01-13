import React from 'react';
import { LogEntry } from '../types';

interface HistoryLogProps {
  logs: LogEntry[];
  onDeleteLog: (logId: string) => void;
}

const HistoryLog: React.FC<HistoryLogProps> = ({ logs, onDeleteLog }) => {
  if (logs.length === 0) {
    return (
      <div className='bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center'>
        <p className='text-gray-500'>No history events recorded yet.</p>
      </div>
    );
  }

  const formatTime = (ts: number) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(ts);
  };

  const getBadgeColor = (action: LogEntry['action']) => {
    switch (action) {
      case 'TASK_CREATED':
        return 'bg-blue-100 text-blue-700';
      case 'TASK_UPDATED':
        return 'bg-yellow-100 text-yellow-700';
      case 'SESSION_ADDED':
        return 'bg-green-100 text-green-700';
      case 'TASK_CLOSED':
        return 'bg-gray-100 text-gray-700';
      case 'DATA_IMPORTED':
        return 'bg-purple-100 text-purple-700';
      case 'TASK_DELETED':
        return 'bg-red-100 text-red-700';
      case 'TASK_REOPENED':
        return 'bg-indigo-100 text-indigo-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className='space-y-4'>
      <div className='flex justify-between items-center'>
        <div>
          <h2 className='text-2xl font-bold text-gray-900'>Activity Log</h2>
          <p className='text-sm text-gray-500 mt-1'>
            Click delete on any log to restore to that point in time
          </p>
        </div>
      </div>
      <div className='bg-white rounded-xl border overflow-hidden'>
        <ul className='divide-y divide-gray-100'>
          {logs.map((log) => (
            <li
              key={log.id}
              className='p-4 hover:bg-gray-50 transition-colors group relative'
            >
              <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2'>
                <div className='flex items-start gap-3'>
                  <span
                    className={`mt-0.5 px-2 py-0.5 text-[10px] font-bold uppercase rounded whitespace-nowrap ${getBadgeColor(
                      log.action
                    )}`}
                  >
                    {log.action.replace('_', ' ')}
                  </span>
                  <div>
                    <p className='text-sm font-semibold text-gray-900'>
                      {log.taskName ? log.taskName : 'System'}
                    </p>
                    <p className='text-sm text-gray-600'>{log.details}</p>
                  </div>
                </div>
                <div className='flex items-center gap-4'>
                  <div className='text-xs text-gray-400 whitespace-nowrap'>
                    {formatTime(log.timestamp)}
                  </div>
                  <button
                    onClick={() => onDeleteLog(log.id)}
                    className='opacity-0 group-hover:opacity-100 text-purple-400 hover:text-purple-600 transition-opacity p-1'
                    title='Restore to this point (removes all actions after this)'
                  >
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='16'
                      height='16'
                      fill='currentColor'
                      viewBox='0 0 16 16'
                    >
                      <path d='M8.515 1.019A7 7 0 0 0 8 1V0a8 8 0 0 1 .589.022l-.074.997zm2.004.45a7.003 7.003 0 0 0-.985-.299l.219-.976c.383.086.76.2 1.126.342l-.36.933zm1.37.71a7.01 7.01 0 0 0-.439-.27l.493-.87a8.025 8.025 0 0 1 .979.654l-.615.789a6.996 6.996 0 0 0-.418-.302zm1.834 1.79a6.99 6.99 0 0 0-.653-.796l.724-.69c.27.285.52.59.747.91l-.818.576zm.744 1.352a7.08 7.08 0 0 0-.214-.468l.893-.45a7.976 7.976 0 0 1 .45 1.088l-.95.313a7.023 7.023 0 0 0-.179-.483zm.53 2.507a6.991 6.991 0 0 0-.1-1.025l.985-.17c.067.386.106.778.116 1.17l-1 .025zm-.131 1.538c.033-.17.06-.339.081-.51l.993.123a7.957 7.957 0 0 1-.23 1.155l-.964-.267c.046-.165.086-.332.12-.501zm-.952 2.379c.184-.29.346-.594.486-.908l.914.405c-.16.36-.345.706-.555 1.038l-.845-.535zm-.964 1.205c.122-.122.239-.248.35-.378l.758.653a8.073 8.073 0 0 1-.401.432l-.707-.707z' />
                      <path d='M8 1a7 7 0 1 0 4.95 11.95l.707.707A8.001 8.001 0 1 1 8 0v1z' />
                      <path d='M7.5 3a.5.5 0 0 1 .5.5v5.21l3.248 1.856a.5.5 0 0 1-.496.868l-3.5-2A.5.5 0 0 1 7 9V3.5a.5.5 0 0 1 .5-.5z' />
                    </svg>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HistoryLog;
