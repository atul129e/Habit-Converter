import React, { useState } from 'react';
import { useTracker } from '../context/TrackerContext';
import { Check, Flame, Calendar as CalendarIcon, Plus } from 'lucide-react';
import GoalFormModal from '../components/GoalFormModal';

export default function Dashboard({ onNavigateToGoals }) {
  const { goals, categories, logs, selectedDate, setSelectedDate, updateLog, getDayProgress, calculateStreaks } = useTracker();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeGoals = goals.filter(g => g.active && g.createdAt <= selectedDate);
  const dayProgress = getDayProgress(selectedDate);
  const { currentStreak } = calculateStreaks();

  const handleSimpleToggle = (goal) => {
    const currentEntry = logs[selectedDate]?.[goal.id] || {};
    updateLog(selectedDate, goal.id, {
      completed: !currentEntry.completed,
      value: !currentEntry.completed ? 1 : 0
    });
  };

  const handleQuantityChange = (goal, val) => {
    const num = parseFloat(val) || 0;
    const completed = num >= goal.target;
    updateLog(selectedDate, goal.id, {
      completed,
      value: Math.max(0, num)
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Date Header & Quick Info */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-sm">
            <CalendarIcon className="w-4 h-4" />
            <span>Tracking Date</span>
          </div>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="text-2xl font-bold bg-transparent border-none text-slate-800 dark:text-white focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Flame className="w-8 h-8 text-amber-500 fill-amber-500" />
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Current Streak</p>
              <p className="text-xl font-bold text-slate-800 dark:text-white">{currentStreak} Days</p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Daily Progress</p>
            <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{dayProgress.percent}%</p>
          </div>
        </div>
      </div>

      {/* Zero State check */}
      {goals.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 p-12 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 text-center space-y-4">
          <p className="text-4xl">❄️</p>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">Start your winter journey</h3>
          <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Create your first goal to begin tracking your productivity and building habits this winter.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium text-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Your First Goal</span>
          </button>
        </div>
      ) : (
        /* Active Goals Checklist */
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">Today's Tasks</h2>
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1"
            >
              <Plus className="w-4 h-4" />
              <span>New Goal</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeGoals.map((goal) => {
              const cat = categories.find(c => c.id === goal.categoryId);
              const log = logs[selectedDate]?.[goal.id] || {};

              if (goal.type === 'simple') {
                const isDone = !!log.completed;
                return (
                  <div
                    key={goal.id}
                    onClick={() => handleSimpleToggle(goal)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      isDone
                        ? 'bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div>
                      <span className={`inline-block px-2 py-0.5 text-xs text-white rounded mb-1 ${cat?.color || 'bg-slate-500'}`}>
                        {cat?.name || 'General'}
                      </span>
                      <h4 className={`font-semibold ${isDone ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-white'}`}>
                        {goal.name}
                      </h4>
                    </div>

                    <div className={`w-7 h-7 rounded-full flex items-center justify-center border ${
                      isDone ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 dark:border-slate-600'
                    }`}>
                      {isDone && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  </div>
                );
              }

              // Quantity Goal
              const currentVal = log.value || 0;
              const targetVal = goal.target || 1;
              const percent = Math.min(100, Math.round((currentVal / targetVal) * 100));

              return (
                <div
                  key={goal.id}
                  className="p-4 rounded-xl border bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className={`inline-block px-2 py-0.5 text-xs text-white rounded mb-1 ${cat?.color || 'bg-slate-500'}`}>
                        {cat?.name || 'General'}
                      </span>
                      <h4 className="font-semibold text-slate-800 dark:text-white">{goal.name}</h4>
                    </div>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {currentVal} / {targetVal} {goal.unit}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-600 h-full transition-all duration-300"
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-slate-500 dark:text-slate-400">{percent}% Completed</span>
                    <input
                      type="number"
                      step="any"
                      value={currentVal || ''}
                      onChange={(e) => handleQuantityChange(goal, e.target.value)}
                      placeholder="0"
                      className="w-20 px-2 py-1 text-right text-sm border border-slate-300 dark:border-slate-600 rounded bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <GoalFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}