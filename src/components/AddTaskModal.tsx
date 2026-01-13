import React, { useState } from 'react';

interface AddTaskModalProps {
  onClose: () => void;
  onAdd: (name: string, wd: number, description?: string) => void;
}

const AddTaskModal: React.FC<AddTaskModalProps> = ({ onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [wd, setWd] = useState<number>(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const trimmedDescription = description.trim() || undefined;
    onAdd(name, wd, trimmedDescription);
  };

  return (
    <div className='fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/50 backdrop-blur-sm'>
      <div className='bg-white rounded-2xl shadow-xl w-full max-w-md p-6 m-4'>
        <h3 className='text-xl font-bold text-gray-900 mb-4'>
          Create New Task
        </h3>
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
              placeholder='e.g. Project Apollo UI Design'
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
              Allowed Working Days (WD)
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
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;
