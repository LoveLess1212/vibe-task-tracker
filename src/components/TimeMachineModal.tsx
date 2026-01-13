import React, { useState } from 'react';
import { taskStore } from '../store/TaskStore';

interface TimeMachineModalProps {
  onClose: () => void;
  onRestore: () => void;
}

const TimeMachineModal: React.FC<TimeMachineModalProps> = ({
  onClose,
  onRestore,
}) => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('12:00');
  const [preview, setPreview] = useState<{
    tasks: number;
    logs: number;
  } | null>(null);

  const handlePreview = () => {
    if (!selectedDate) return;

    const [year, month, day] = selectedDate.split('-').map(Number);
    const [hours, minutes] = selectedTime.split(':').map(Number);
    const timestamp = new Date(year, month - 1, day, hours, minutes).getTime();

    const state = taskStore.calculateState(timestamp);
    setPreview({
      tasks: state.tasks.length,
      logs: state.logs.length,
    });
  };

  const handleRestore = () => {
    if (!selectedDate) return;

    const [year, month, day] = selectedDate.split('-').map(Number);
    const [hours, minutes] = selectedTime.split(':').map(Number);
    const timestamp = new Date(year, month - 1, day, hours, minutes).getTime();

    if (
      confirm(
        `⚠️ WARNING: This will restore your data to ${selectedDate} ${selectedTime}.\n\nAll actions after this point will be permanently deleted.\n\nAre you sure you want to continue?`
      )
    ) {
      taskStore.restoreToTimestamp(timestamp);
      onRestore();
      onClose();
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className='fixed inset-0 z-50 mt-0 flex items-center justify-center bg-black/50 backdrop-blur-sm'>
      <div className='bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 m-4'>
        <div className='flex items-start gap-3 mb-6'>
          <div className='w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0'>
            <span className='text-2xl'>⏰</span>
          </div>
          <div className='flex-1'>
            <h3 className='text-xl font-bold text-gray-900'>Time Machine</h3>
            <p className='text-gray-500 text-sm mt-1'>
              Restore your data to a previous point in time. This action cannot
              be undone.
            </p>
          </div>
        </div>

        <div className='bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6'>
          <div className='flex items-start gap-2'>
            <span className='text-amber-600 text-lg'>⚠️</span>
            <div className='text-sm text-amber-800'>
              <p className='font-semibold'>Warning: Destructive Action</p>
              <p className='mt-1'>
                All changes after the selected time will be permanently deleted.
                Make sure to export a backup first.
              </p>
            </div>
          </div>
        </div>

        <div className='space-y-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Select Date
            </label>
            <input
              type='date'
              max={today}
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setPreview(null);
              }}
              className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition-all'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Select Time
            </label>
            <input
              type='time'
              value={selectedTime}
              onChange={(e) => {
                setSelectedTime(e.target.value);
                setPreview(null);
              }}
              className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition-all'
            />
          </div>

          {preview && (
            <div className='bg-purple-50 border border-purple-200 rounded-lg p-4'>
              <h4 className='font-semibold text-purple-900 mb-2'>Preview</h4>
              <div className='text-sm text-purple-800 space-y-1'>
                <p>
                  • Tasks at this point:{' '}
                  <span className='font-bold'>{preview.tasks}</span>
                </p>
                <p>
                  • Log entries:{' '}
                  <span className='font-bold'>{preview.logs}</span>
                </p>
              </div>
            </div>
          )}

          <button
            onClick={handlePreview}
            disabled={!selectedDate}
            className='w-full px-4 py-2 border border-purple-300 text-purple-700 rounded-lg font-medium hover:bg-purple-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
          >
            Preview State
          </button>
        </div>

        <div className='flex gap-3 pt-6 mt-6 border-t'>
          <button
            onClick={onClose}
            className='flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors'
          >
            Cancel
          </button>
          <button
            onClick={handleRestore}
            disabled={!selectedDate || !preview}
            className='flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
          >
            Restore to This Point
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimeMachineModal;
