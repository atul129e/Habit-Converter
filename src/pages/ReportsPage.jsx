import React, { useState } from 'react';
import { useTracker } from '../context/TrackerContext';
import { getWinterSeasonRange, getAllDatesInRange } from '../utils/dateUtils';

export default function ReportsPage() {
  const { goals, categories, logs, getDayProgress, calculateStreaks } = useTracker();
  const season = getWinterSeasonRange();

  const [startDate, setStartDate] = useState(season.startDateStr);
  const [endDate, setEndDate] = useState(season.endDateStr);

  const rangeDates = getAllDatesInRange(startDate, endDate);
  const { currentStreak, longestStreak } = calculateStreaks();

  let totalPossible = 0;
  let totalDone = 0;

  rangeDates.forEach(d => {
    const prog = getDayProgress(d);
    totalPossible += prog.total;
    totalDone += prog.completedCount;
  });

  const overallPercent = totalPossible > 0 ? Math.round((totalDone / totalPossible) * 100) : 0;

  return (
    <div className="space-y-6 pb-12">
      {/* Date Filter */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">Custom Period Report</h2>
        <div className="flex items-center space-x-2">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="px-2 py-1 text-sm border border-slate-300 dark:border-slate-600 rounded bg-transparent text-slate-800 dark:text-white"
          />
          <span className="text-slate-400">to</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="px-2 py-1 text-sm border border-slate-300 dark:border-slate-600 rounded bg-transparent text-slate-800 dark:text-white"
          />
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-indigo-600 text-white p-6 rounded-xl shadow-md space-y-4">
        <h3 className="text-xl font-bold">Winter Overview Report</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          <div>
            <p className="text-xs text-indigo-200">Total Tracked Days</p>
            <p className="text-2xl font-extrabold">{rangeDates.length}</p>
          </div>
          <div>
            <p className="text-xs text-indigo-200">Overall Success Rate</p>
            <p className="text-2xl font-extrabold">{overallPercent}%</p>
          </div>
          <div>
            <p className="text-xs text-indigo-200">Current Streak</p>
            <p className="text-2xl font-extrabold">{currentStreak}</p>
          </div>
          <div>
            <p className="text-xs text-indigo-200">Longest Streak</p>
            <p className="text-2xl font-extrabold">{longestStreak}</p>
          </div>
        </div>
      </div>
    </div>
  );
}