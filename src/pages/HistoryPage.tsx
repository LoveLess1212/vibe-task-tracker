import React from 'react';
import HistoryLog from '../components/HistoryLog';
import DeletedTasks from '../components/DeletedTasks';
import { useTaskHistory } from '../hooks/useTaskHistory';

const HistoryPage: React.FC = () => {
  const { logs, deleteLog, getDeletedTasks, restoreDeletedTask } =
    useTaskHistory();
  const deletedTasks = getDeletedTasks();

  return (
    <>
      <DeletedTasks
        deletedTasks={deletedTasks}
        onRestore={restoreDeletedTask}
      />
      <HistoryLog logs={logs} onDeleteLog={deleteLog} />
    </>
  );
};

export default HistoryPage;
