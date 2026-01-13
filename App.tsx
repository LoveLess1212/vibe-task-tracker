import React, { useState } from 'react';
import { AppTab } from './src/types';
import Header from './src/components/Header';
import Router from './src/components/Router';
import OldTaskNotification from './src/components/OldTaskNotification';
import { useOldTaskCleanup } from './src/hooks/useOldTaskCleanup';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.TASKS);

  // Old task cleanup hook
  const { oldTasks, showNotification, dismissNotification, exportAndDelete } =
    useOldTaskCleanup(true);

  return (
    <div className='min-h-screen pb-20'>
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <main className='max-w-6xl mx-auto px-4 py-8'>
        <Router activeTab={activeTab} />
      </main>

      {/* Old task cleanup notification */}
      {showNotification && (
        <OldTaskNotification
          tasks={oldTasks}
          onExportAndDelete={exportAndDelete}
          onDismiss={dismissNotification}
        />
      )}
    </div>
  );
};

export default App;
