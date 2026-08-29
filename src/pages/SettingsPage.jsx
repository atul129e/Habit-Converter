import React, { useRef } from 'react';
import { useTracker } from '../context/TrackerContext';
import { Download, Upload, RefreshCw, Moon, Sun } from 'lucide-react';

export default function SettingsPage() {
  const { theme, toggleTheme, resetAllData, importData, categories, goals, logs } = useTracker();
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const data = { categories, goals, logs, theme };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `winter-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        importData(parsed);
        alert('Data imported successfully!');
      } catch (err) {
        alert('Failed to import file. Make sure it is valid JSON.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 pb-12 max-w-2xl mx-auto">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 space-y-6">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Settings</h2>

        {/* Theme Setting */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="font-semibold text-slate-800 dark:text-white">Appearance</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Switch light or dark color scheme</p>
          </div>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center space-x-2 text-sm font-medium text-slate-800 dark:text-white"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
          </button>
        </div>

        <hr className="border-slate-200 dark:border-slate-700" />

        {/* Export / Import */}
        <div className="space-y-3">
          <p className="font-semibold text-slate-800 dark:text-white">Data Backup</p>
          <div className="flex space-x-3">
            <button
              onClick={handleExport}
              className="flex-1 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center justify-center space-x-2 text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              <span>Export JSON</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 py-2 px-4 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg flex items-center justify-center space-x-2 text-sm font-medium"
            >
              <Upload className="w-4 h-4" />
              <span>Import JSON</span>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImport}
              accept=".json"
              className="hidden"
            />
          </div>
        </div>

        <hr className="border-slate-200 dark:border-slate-700" />

        {/* Reset */}
        <div className="space-y-2">
          <p className="font-semibold text-rose-600">Danger Zone</p>
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to delete all categories, goals, and history?')) {
                resetAllData();
              }
            }}
            className="w-full py-2 px-4 border border-rose-300 dark:border-rose-800 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg flex items-center justify-center space-x-2 text-sm font-medium"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset All Application Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}