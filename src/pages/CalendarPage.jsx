import React, { useState } from 'react';
import { useTracker } from '../context/TrackerContext';
import { getWinterSeasonRange, getAllDatesInRange, parseDate } from '../utils/dateUtils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarPage({ onSelectDate }) {
  const { getDayProgress } = useTracker();
  
  // Default tracking period view initialized from active season
  const season = getWinterSeasonRange();
  const [currentMonthIdx, setCurrentMonthIdx] = useState(0);

  // Month list calculation covering Sep -> Feb range
  const months = [
    { name: 'September', year: season.startYear, month: 8 },
    { name: 'October', year: season.startYear, month: 9 },
    { name: 'November', year: season.startYear, month: 10 },
    { name: 'December', year: season.startYear, month: 11 },
    { name: 'January', year: season.endYear, month: 0 },
    { name: 'February', year: season.endYear, month: 1 },
  ];

  const activeMonth = months[currentMonthIdx];

  const getDaysInMonthGrid = () => {
    const firstDay = new Date(activeMonth.year, activeMonth.month, 1);
    const lastDay = new Date(activeMonth.year, activeMonth.month + 1, 0);
    
    const days = [];
    const startingDayOfWeek = firstDay.getDay();

    // Pad blank days
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
      const yearStr = activeMonth.year;
      const monthStr = String(activeMonth.month + 1).padStart(2, '0');
      const dayStr = String(d).padStart(2, '0');
      days.push(`${yearStr}-${monthStr}-${dayStr}`);
    }

    return days;
  };

  const gridDays = getDaysInMonthGrid();

  const getIntensityClass = (percent) => {
    if (percent === 0) return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
    if (percent < 40) return 'bg-indigo-100 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border-indigo-200';
    if (percent < 80) return 'bg-indigo-300 dark:bg-indigo-800 text-indigo-900 dark:text-indigo-100';
    return 'bg-indigo-600 text-white font-bold';
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
        <button
          disabled={currentMonthIdx === 0}
          onClick={() => setCurrentMonthIdx(prev => prev - 1)}
          className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30"
        >
          <ChevronLeft className="w-5 h-5 text-slate-700 dark:text-slate-200" />
        </button>

        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          {activeMonth.name} {activeMonth.year}
        </h2>

        <button
          disabled={currentMonthIdx === months.length - 1}
          onClick={() => setCurrentMonthIdx(prev => prev + 1)}
          className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30"
        >
          <ChevronRight className="w-5 h-5 text-slate-700 dark:text-slate-200" />
        </button>
      </div>

      {/* Grid */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
        <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-bold text-slate-400">
          <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {gridDays.map((dateStr, idx) => {
            if (!dateStr) {
              return <div key={`empty-${idx}`} className="h-14 md:h-20 rounded-lg bg-transparent" />;
            }

            const dayNum = parseInt(dateStr.split('-')[2], 10);
            const { percent, total } = getDayProgress(dateStr);
            const colorClass = total > 0 ? getIntensityClass(percent) : 'bg-slate-50 dark:bg-slate-800/50 text-slate-400';

            return (
              <button
                key={dateStr}
                onClick={() => onSelectDate(dateStr)}
                className={`h-14 md:h-20 rounded-lg p-2 border border-transparent flex flex-col justify-between transition-transform hover:scale-[1.02] ${colorClass}`}
              >
                <span className="text-xs font-semibold">{dayNum}</span>
                {total > 0 && (
                  <span className="text-[10px] self-end">{percent}%</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}