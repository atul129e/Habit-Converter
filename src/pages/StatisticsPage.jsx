import React from 'react';
import { useTracker } from '../context/TrackerContext';
import { getWinterSeasonRange, getAllDatesInRange } from '../utils/dateUtils';
import { Trophy, Award, Flame, CheckCircle } from 'lucide-react';

export default function StatisticsPage() {
  const { goals, categories, logs, getDayProgress, calculateStreaks } = useTracker();
  const season = getWinterSeasonRange();
  const dates = getAllDatesInRange(season.startDateStr, season.endDateStr);

  const { currentStreak, longestStreak } = calculateStreaks();

  // Aggregate stats
  let totalCompletions = 0;
  let bestDay = { date: 'N/A', percent: -1 };

  dates.forEach(d => {
    const p = getDayProgress(d);
    if (p.completedCount > 0) totalCompletions += p.completedCount;
    if (p.total > 0 && p.percent > bestDay.percent) {
      bestDay = { date: d, percent: p.percent };
    }
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center space-x-3">
          <Flame className="w-8 h-8 text-amber-500" />
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Current Streak</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">{currentStreak} Days</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center space-x-3">
          <Trophy className="w-8 h-8 text-indigo-500" />
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Longest Streak</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">{longestStreak} Days</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center space-x-3">
          <CheckCircle className="w-8 h-8 text-emerald-500" />
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Total Check-ins</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">{totalCompletions}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center space-x-3">
          <Award className="w-8 h-8 text-purple-500" />
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Best Day</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">
              {bestDay.percent >= 0 ? `${bestDay.percent}%` : 'N/A'}
            </p>
          </div>
        </div>
      </div>

      {/* Goal Breakdown */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Individual Goal Performance</h3>
        <div className="space-y-4">
          {goals.map((goal) => {
            let activeDays = 0;
            let successDays = 0;

            dates.forEach(d => {
              const entry = logs[d]?.[goal.id];
              if (entry) {
                activeDays++;
                if (entry.completed) successDays++;
              }
            });

            const percent = activeDays > 0 ? Math.round((successDays / activeDays) * 100) : 0;

            return (
              <div key={goal.id} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{goal.name}</span>
                  <span className="text-slate-500 dark:text-slate-400">{successDays} days ({percent}%)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-indigo-600 h-full" style={{ width: `${percent}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}