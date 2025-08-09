import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useMoodStore = create(
  persist(
    (set, get) => ({
      moodEntries: [],
      currentStreak: 0,
      longestStreak: 0,
      
      addMoodEntry: (entry) => {
        const newEntry = {
          id: Date.now(),
          timestamp: new Date().toISOString(),
          ...entry,
        };
        
        set((state) => {
          const newEntries = [...state.moodEntries, newEntry];
          const streak = calculateStreak(newEntries);
          
          return {
            moodEntries: newEntries,
            currentStreak: streak.current,
            longestStreak: Math.max(streak.current, state.longestStreak),
          };
        });
      },
      
      getMoodAnalytics: () => {
        const { moodEntries } = get();
        const last7Days = moodEntries.filter(entry => {
          const entryDate = new Date(entry.timestamp);
          const sevenDaysAgo = new Date();
          sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
          return entryDate >= sevenDaysAgo;
        });
        
        const last30Days = moodEntries.filter(entry => {
          const entryDate = new Date(entry.timestamp);
          const thirtyDaysAgo = new Date();
          thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
          return entryDate >= thirtyDaysAgo;
        });
        
        return {
          last7Days,
          last30Days,
          totalEntries: moodEntries.length,
          averageMood: moodEntries.length > 0 
            ? moodEntries.reduce((sum, entry) => sum + entry.moodScore, 0) / moodEntries.length 
            : 0,
        };
      },
      
      getMoodTrends: () => {
        const { moodEntries } = get();
        const today = new Date();
        const trends = [];
        
        for (let i = 6; i >= 0; i--) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];
          
          const dayEntries = moodEntries.filter(entry => 
            entry.timestamp.startsWith(dateStr)
          );
          
          const averageMood = dayEntries.length > 0
            ? dayEntries.reduce((sum, entry) => sum + entry.moodScore, 0) / dayEntries.length
            : null;
          
          trends.push({
            date: dateStr,
            averageMood,
            entries: dayEntries.length,
          });
        }
        
        return trends;
      },
    }),
    {
      name: 'mindmate-mood',
      partialize: (state) => ({
        moodEntries: state.moodEntries,
        currentStreak: state.currentStreak,
        longestStreak: state.longestStreak,
      }),
    }
  )
);

// Helper function to calculate streak
const calculateStreak = (entries) => {
  if (entries.length === 0) return { current: 0 };
  
  const sortedEntries = entries.sort((a, b) => 
    new Date(b.timestamp) - new Date(a.timestamp)
  );
  
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  for (let i = 0; i < sortedEntries.length; i++) {
    const entryDate = new Date(sortedEntries[i].timestamp);
    entryDate.setHours(0, 0, 0, 0);
    
    const expectedDate = new Date(today);
    expectedDate.setDate(today.getDate() - i);
    
    if (entryDate.getTime() === expectedDate.getTime()) {
      streak++;
    } else {
      break;
    }
  }
  
  return { current: streak };
}; 