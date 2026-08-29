import React, { createContext, useContext, useState, useEffect } from 'react';
import { getTodayStr, getWinterSeasonRange, getAllDatesInRange, parseDate, formatDate } from '../utils/dateUtils';

const STORAGE_KEY = 'winterHabitTracker_v1';

const defaultCategories = [
  { id: 'cat-1', name: 'Study', color: 'bg-blue-500' },
  { id: 'cat-2', name: 'Fitness', color: 'bg-green-500' },
  { id: 'cat-3', name: 'Personal', color: 'bg-purple-500' },
];

const TrackerContext = createContext();

export const TrackerProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [goals, setGoals] = useState([]);
  const [logs, setLogs] = useState({}); // format: { 'YYYY-MM-DD': { goalId: { completed: boolean, value: number, target: number } } }
  const [theme, setTheme] = useState('light');
  const [selectedDate, setSelectedDate] = useState(getTodayStr());

  // Load Initial Data
  useEffect(() => {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (rawData) {
      try {
        const parsed = JSON.parse(rawData);
        setCategories(parsed.categories || defaultCategories);
        setGoals(parsed.goals || []);
        setLogs(parsed.logs || {});
        setTheme(parsed.theme || 'light');
      } catch (e) {
        console.error('Failed to parse local storage data:', e);
      }
    } else {
      setCategories(defaultCategories);
    }
  }, []);

  // Save Data on Change
  useEffect(() => {
    const dataToSave = { categories, goals, logs, theme };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));

    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [categories, goals, logs, theme]);

  // Actions
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const addCategory = (name, color = 'bg-indigo-500') => {
    const newCat = { id: `cat-${Date.now()}`, name, color };
    setCategories(prev => [...prev, newCat]);
  };

  const editCategory = (id, name, color) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, name, color } : c));
  };

  const deleteCategory = (id) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  const addGoal = (goalData) => {
    const newGoal = {
      id: `goal-${Date.now()}`,
      active: true,
      createdAt: getTodayStr(),
      ...goalData, // { name, categoryId, type ('simple'|'quantity'), target, unit }
    };
    setGoals(prev => [...prev, newGoal]);
  };

  const editGoal = (id, updatedFields) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, ...updatedFields } : g));
  };

  const toggleGoalActive = (id) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, active: !g.active } : g));
  };

  const deleteGoal = (id) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const updateLog = (dateStr, goalId, completionData) => {
    setLogs(prev => {
      const dateLog = prev[dateStr] || {};
      const goalObj = goals.find(g => g.id === goalId);
      
      return {
        ...prev,
        [dateStr]: {
          ...dateLog,
          [goalId]: {
            ...completionData,
            // Lock metadata snapshot inside history
            targetSnapshot: goalObj ? goalObj.target : completionData.target,
            unitSnapshot: goalObj ? goalObj.unit : completionData.unit
          }
        }
      };
    });
  };

  const resetAllData = () => {
    setCategories(defaultCategories);
    setGoals([]);
    setLogs({});
    setTheme('light');
    localStorage.removeItem(STORAGE_KEY);
  };

  const importData = (jsonData) => {
    if (!jsonData.categories || !jsonData.goals || !jsonData.logs) {
      throw new Error('Invalid backup file format.');
    }
    setCategories(jsonData.categories);
    setGoals(jsonData.goals);
    setLogs(jsonData.logs);
    if (jsonData.theme) setTheme(jsonData.theme);
  };

  // Helper Stats Engines
  const getDayProgress = (dateStr) => {
    const activeGoals = goals.filter(g => g.active && g.createdAt <= dateStr);
    if (activeGoals.length === 0) return { percent: 0, completedCount: 0, total: 0 };

    const dateLog = logs[dateStr] || {};
    let totalPercent = 0;
    let completedCount = 0;

    activeGoals.forEach(goal => {
      const entry = dateLog[goal.id];
      if (entry) {
        if (goal.type === 'simple') {
          if (entry.completed) {
            totalPercent += 100;
            completedCount++;
          }
        } else {
          const target = entry.targetSnapshot || goal.target || 1;
          const val = entry.value || 0;
          const p = Math.min(100, (val / target) * 100);
          totalPercent += p;
          if (p >= 100) completedCount++;
        }
      }
    });

    const averagePercent = Math.round(totalPercent / activeGoals.length);
    return {
      percent: averagePercent,
      completedCount,
      total: activeGoals.length
    };
  };

  const calculateStreaks = () => {
    const winterRange = getWinterSeasonRange(getTodayStr());
    const allDates = getAllDatesInRange(winterRange.startDateStr, getTodayStr());

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    for (let i = 0; i < allDates.length; i++) {
      const dStr = allDates[i];
      const prog = getDayProgress(dStr);
      
      if (prog.total > 0 && prog.percent === 100) {
        tempStreak++;
        if (tempStreak > longestStreak) longestStreak = tempStreak;
      } else if (prog.total > 0) {
        tempStreak = 0;
      }
    }

    // Determine current streak ending today or yesterday
    let checkIdx = allDates.length - 1;
    while (checkIdx >= 0) {
      const dStr = allDates[checkIdx];
      const prog = getDayProgress(dStr);
      if (prog.total > 0 && prog.percent === 100) {
        currentStreak++;
        checkIdx--;
      } else if (checkIdx === allDates.length - 1 && prog.total === 0) {
        // Skip today if no goals were defined yet
        checkIdx--;
      } else {
        break;
      }
    }

    return { currentStreak, longestStreak };
  };

  return (
    <TrackerContext.Provider value={{
      categories,
      goals,
      logs,
      theme,
      selectedDate,
      setSelectedDate,
      toggleTheme,
      addCategory,
      editCategory,
      deleteCategory,
      addGoal,
      editGoal,
      toggleGoalActive,
      deleteGoal,
      updateLog,
      resetAllData,
      importData,
      getDayProgress,
      calculateStreaks
    }}>
      {children}
    </TrackerContext.Provider>
  );
};

export const useTracker = () => useContext(TrackerContext);