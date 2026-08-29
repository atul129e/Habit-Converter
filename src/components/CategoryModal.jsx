import React, { useState } from 'react';
import Modal from './Modal';
import { useTracker } from '../context/TrackerContext';

const availableColors = [
  'bg-indigo-500', 'bg-blue-500', 'bg-green-500', 
  'bg-purple-500', 'bg-rose-500', 'bg-amber-500'
];

export default function CategoryModal({ isOpen, onClose, initialData = null }) {
  const { addCategory, editCategory } = useTracker();
  const [name, setName] = useState(initialData ? initialData.name : '');
  const [color, setColor] = useState(initialData ? initialData.color : availableColors[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (initialData) {
      editCategory(initialData.id, name.trim(), color);
    } else {
      addCategory(name.trim(), color);
    }
    setName('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Category' : 'Add Category'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Category Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g. Health"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Badge Color
          </label>
          <div className="flex space-x-3">
            {availableColors.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setColor(c)}
                className={`w-8 h-8 rounded-full ${c} ${
                  color === c ? 'ring-2 ring-offset-2 ring-indigo-600 dark:ring-offset-slate-800' : ''
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-end space-x-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-md text-slate-700 dark:text-slate-300 text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm font-medium"
          >
            Save
          </button>
        </div>
      </form>
    </Modal>
  );
}