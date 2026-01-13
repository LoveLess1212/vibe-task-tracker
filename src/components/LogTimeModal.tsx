import React, { useState, useRef, useEffect } from 'react';
import { Task } from '../types';
import { parseTimeInput } from '../utils/time';

interface LogTimeModalProps {
  task: Task;
  onClose: () => void;
  onLog: (taskId: string, h: number, m: number, note: string) => void;
}

const LogTimeModal: React.FC<LogTimeModalProps> = ({
  task,
  onClose,
  onLog,
}) => {
  const [timeInput, setTimeInput] = useState<string>('');
  const [hours, setHours] = useState<number>(0);
  const [minutes, setMinutes] = useState<number>(0);
  const timeInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    timeInputRef.current?.focus();
  }, []);

  const handleTimeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTimeInput(value);
    const result = parseTimeInput(value);
    if (result) {
      setHours(result.hours);
      setMinutes(result.minutes);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hours === 0 && minutes === 0) return;
    onLog(task.id, hours, minutes, '');
  };

  return (
    <div className='fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/50 backdrop-blur-sm'>
      <div className='bg-white rounded-2xl shadow-xl w-full max-w-md p-6 m-4'>
        <h3 className='text-xl font-bold text-gray-900'>Log Time Session</h3>
        <p className='text-gray-500 text-sm mb-6'>
          For: <span className='font-semibold text-gray-700'>{task.name}</span>
        </p>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Time
            </label>
            <input
              ref={timeInputRef}
              type='text'
              value={timeInput}
              onChange={handleTimeInputChange}
              placeholder='e.g., 2.5 or 2:30 or 2'
              className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all'
            />
            <p className='text-xs text-gray-500 mt-1'>
              Parsed: {hours}h {minutes}m
            </p>
          </div>
          <div className='flex gap-3 pt-4'>
            <button
              type='button'
              onClick={onClose}
              className='flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors'
            >
              Cancel
            </button>
            <button
              type='submit'
              className='flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 shadow-sm transition-colors'
            >
              Save Session
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LogTimeModal;
