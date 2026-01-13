import React, { useState, useEffect } from 'react';
import { Task } from '../types';

interface EditTaskModalProps {
  task: Task;
  onClose: () => void;
  onUpdate: (
    taskId: string,
    name: string,
    wd: number,
    description?: string
  ) => void;
}

const EditTaskModal: React.FC<EditTaskModalProps> = ({
  task,
  onClose,
  onUpdate,
}) => {
  const [name, setName] = useState(task.name);
  const [description, setDescription] = useState(task.description || '');
  const [wd, setWd] = useState<number>(task.workingDays);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onUpdate(task.id, name, wd, description.trim() || undefined);
  };

  return (
    <div className='fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4'>
      <div className='bg-white rounded-2xl shadow-xl w-full max-w-md p-6'>
        <h3 className='text-xl font-bold text-gray-900 mb-2'>Edit Task</h3>
        <p className='text-sm text-gray-500 mb-6'>
          Modify task details or adjust time allowance.
        </p>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Task Name
            </label>
            <input
              type='text'
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all'
            />
          </div>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Description (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none'
              placeholder='Brief description of the task...'
              rows={3}
            />
          </div>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Working Days (WD)
            </label>
            <div className='flex items-center gap-3'>
              <input
                type='number'
                required
                min='0.1'
                step='0.1'
                value={wd}
                onChange={(e) => setWd(parseFloat(e.target.value))}
                className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all'
              />
              <span className='text-sm text-gray-500 whitespace-nowrap'>
                ~ {wd * 8} hours
              </span>
            </div>
            <p className='text-[10px] text-gray-400 mt-1'>
              Changing this updates the "Allowed Hours" total.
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
              Update Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;
