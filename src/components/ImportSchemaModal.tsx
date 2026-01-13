
import React, { useState } from 'react';

interface ImportSchemaModalProps {
  onClose: () => void;
  onImport: (json: string, mode: 'override' | 'soft') => void;
}

const ImportSchemaModal: React.FC<ImportSchemaModalProps> = ({ onClose, onImport }) => {
  const [json, setJson] = useState('');
  const [mode, setMode] = useState<'override' | 'soft'>('soft');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!json.trim()) {
      setError('Please paste the schema JSON.');
      return;
    }

    try {
      JSON.parse(json); // Validate JSON
      onImport(json, mode);
    } catch (err) {
      setError('Invalid JSON format. Please check your data.');
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b">
          <h3 className="text-xl font-bold text-gray-900">Import Schema Backup</h3>
          <p className="text-sm text-gray-500 mt-1">Restore your tasks and logs from a previous export.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4 flex-1 overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Schema JSON Content</label>
            <textarea 
              value={json}
              onChange={(e) => setJson(e.target.value)}
              className="w-full h-48 px-4 py-3 border rounded-xl font-mono text-xs bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder='{ "tasks": [...], "logs": [...] }'
            />
            {error && <p className="text-red-500 text-xs mt-2 font-medium">{error}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setMode('soft')}
              className={`p-4 border-2 rounded-xl text-left transition-all ${mode === 'soft' ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <div className="font-bold text-sm text-gray-900">Soft Merge</div>
              <p className="text-xs text-gray-500 mt-1">Updates existing, adds new, re-opens closed, and merges logs.</p>
            </button>
            <button
              type="button"
              onClick={() => setMode('override')}
              className={`p-4 border-2 rounded-xl text-left transition-all ${mode === 'override' ? 'border-red-600 bg-red-50/50' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <div className="font-bold text-sm text-red-600">Override ALL</div>
              <p className="text-xs text-gray-500 mt-1">Wipes all current data and replaces it with the import.</p>
            </button>
          </div>
        </form>

        <div className="p-6 bg-gray-50 flex gap-3">
          <button 
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit"
            className={`flex-1 px-4 py-2 text-white rounded-lg font-medium shadow-sm transition-colors ${mode === 'override' ? 'bg-red-600 hover:bg-red-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}
          >
            {mode === 'override' ? 'Override Current Data' : 'Merge Data'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImportSchemaModal;
