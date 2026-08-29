import React, { useState } from 'react';
import { useTracker } from '../context/TrackerContext';
import { Plus, Edit2, Trash2, Power } from 'lucide-react';
import GoalFormModal from '../components/GoalFormModal';
import CategoryModal from '../components/CategoryModal';

export default function GoalsPage() {
  const { goals, categories, toggleGoalActive, deleteGoal, deleteCategory } = useTracker();
  
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState(null);

  return (
    <div className="space-y-8 pb-12">
      {/* Category Management */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">Categories</h2>
          <button
            onClick={() => { setEditingCat(null); setIsCatModalOpen(true); }}
            className="flex items-center space-x-1 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className={`w-3 h-3 rounded-full ${cat.color}`} />
                <span className="font-semibold text-slate-800 dark:text-white">{cat.name}</span>
              </div>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => { setEditingCat(cat); setIsCatModalOpen(true); }}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteCategory(cat.id)}
                  className="p-1 text-slate-400 hover:text-rose-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Goal Management */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">All Goals</h2>
          <button
            onClick={() => { setEditingGoal(null); setIsGoalModalOpen(true); }}
            className="flex items-center space-x-1 text-sm font-medium px-3 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            <Plus className="w-4 h-4" />
            <span>Add Goal</span>
          </button>
        </div>

        <div className="space-y-3">
          {goals.map((goal) => {
            const cat = categories.find(c => c.id === goal.categoryId);
            return (
              <div
                key={goal.id}
                className={`bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  !goal.active ? 'opacity-60' : ''
                }`}
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-0.5 text-xs text-white rounded ${cat?.color || 'bg-slate-500'}`}>
                      {cat?.name || 'General'}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      {goal.type === 'simple' ? 'Simple' : `Target: ${goal.target} ${goal.unit}`}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-white mt-1">{goal.name}</h3>
                </div>

                <div className="flex items-center space-x-2 self-end sm:self-center">
                  <button
                    onClick={() => toggleGoalActive(goal.id)}
                    className={`p-2 rounded-md ${goal.active ? 'text-green-600 hover:bg-green-50 dark:hover:bg-green-950/30' : 'text-slate-400 hover:bg-slate-100'}`}
                    title={goal.active ? 'Disable Goal' : 'Enable Goal'}
                  >
                    <Power className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => { setEditingGoal(goal); setIsGoalModalOpen(true); }}
                    className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => deleteGoal(goal.id)}
                    className="p-2 text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <GoalFormModal isOpen={isGoalModalOpen} onClose={() => setIsGoalModalOpen(false)} editGoalData={editingGoal} />
      <CategoryModal isOpen={isCatModalOpen} onClose={() => setIsCatModalOpen(false)} initialData={editingCat} />
    </div>
  );
}