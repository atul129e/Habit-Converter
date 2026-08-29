import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { useTracker } from '../context/TrackerContext';

export default function GoalFormModal({ isOpen, onClose, editGoalData = null }) {
  const { categories, addGoal, editGoal } = useTracker();
  
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [type, setType] = useState('simple');
  const [target, setTarget] = useState('1');
  const [unit, setUnit] = useState('Hours');

  useEffect(() => {
    if (editGoalData) {
      setName(editGoalData.name);
      setCategoryId(editGoalData.categoryId);
      setType(editGoalData.type);
      setTarget(editGoalData.target ? String(editGoalData.target) : '1');
      setUnit(editGoalData.unit || 'Hours');
    } else {
      setName('');
      setCategoryId(categories[0]?.id || '');
      setType('simple');
      setTarget('1');
      setUnit('Hours');
    }
  }, [editGoalData, categories, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !categoryId) return;

    const payload = {
      name: name.trim(),
      categoryId,
      type,
      target: type === 'quantity' ? Math.max(0.1, parseFloat(target) || 1) : 1,
      unit: type === 'quantity' ? unit.trim() : ''
    };

    if (editGoalData) {
      editGoal(editGoalData.id, payload);
    } else {
      addGoal(payload);
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editGoalData ? 'Edit Goal' : 'Add New Goal'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Goal Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Practice LeetCode"
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Category
          </label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Goal Type
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setType('simple')}
              className={`py-2 px-3 text-xs font-semibold rounded-md border ${
                type === 'simple'
                  ? 'bg-indigo-50 border-indigo-500 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300'
                  : 'border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400'
              }`}
            >
              Simple (Yes/No)
            </button>
            <button
              type="button"
              onClick={() => setType('quantity')}
              className={`py-2 px-3 text-xs font-semibold rounded-md border ${
                type === 'quantity'
                  ? 'bg-indigo-50 border-indigo-500 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300'
                  : 'border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400'
              }`}
            >
              Quantity Target
            </button>
          </div>
        </div>

        {type === 'quantity' && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Target Value
              </label>
              <input
                type="number"
                step="any"
                min="0.1"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Unit
              </label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="e.g. Hours, Litres"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
          </div>
        )}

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
            Save Goal
          </button>
        </div>
      </form>
    </Modal>
  );
}