import React from 'react';
import { AppTab } from '../types';

interface HeaderProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: AppTab.TASKS, label: 'Active' },
    { id: AppTab.ALL_TASKS, label: 'All' },
    { id: AppTab.HISTORY, label: 'Logs' },
    { id: AppTab.DASHBOARD, label: 'Stats' },
  ];

  return (
    <header className='bg-white border-b sticky top-0 z-10 shadow-sm'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between h-16 items-center'>
          <div className='flex items-center gap-2'>
            <div className='w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold'>
              Z
            </div>
            <h1 className='text-xl font-bold text-gray-900'>ZenTask</h1>
          </div>
          <nav className='flex space-x-2'>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
