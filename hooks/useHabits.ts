 import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

export const useHabits = () => {
  const [habits, setHabits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const systemColorScheme = useColorScheme();
  
  // Initialize from system, but allow manual toggle
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');

  // Sync with system theme changes
  useEffect(() => {
    setIsDarkMode(systemColorScheme === 'dark');
  }, [systemColorScheme]);

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const saved = await AsyncStorage.getItem('@habits_data');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Safety check: ensure we are setting an array
        setHabits(Array.isArray(parsed) ? parsed : []);
      }
    } catch (e) {
      console.error("DevOps Log: Failed to load from disk", e);
    } finally {
      setLoading(false);
    }
  };

  const saveHabitsToDisk = async (updatedHabits: any[]) => {
    try {
      await AsyncStorage.setItem('@habits_data', JSON.stringify(updatedHabits));
    } catch (e) {
      console.error("DevOps Log: Failed to write to disk", e);
    }
  };

  const addHabit = async (newHabit: any) => {
    const habitToAdd = { 
      ...newHabit, 
      id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`, // Added random suffix to prevent ID collision
      completedDates: [],
      createdAt: new Date().toISOString() 
    };
    
    // Functional update ensures we use the most recent state
    setHabits(prev => {
      const updated = [...prev, habitToAdd];
      saveHabitsToDisk(updated);
      return updated;
    });
  };

  const deleteHabit = async (id: string) => {
    setHabits(prev => {
      const updated = prev.filter(h => h.id !== id);
      saveHabitsToDisk(updated);
      return updated;
    });
  };

  const updateHabit = async (id: string, data: any) => {
    setHabits(prev => {
      const updated = prev.map(h => h.id === id ? { ...h, ...data } : h);
      saveHabitsToDisk(updated);
      return updated;
    });
  };

  const toggleHabitCompletion = async (id: string) => {
    const today = new Date().toISOString().split("T")[0];
    
    setHabits(prev => {
      const updated = prev.map(h => {
        if (h.id === id) {
          const completed = h.completedDates || [];
          const isDone = completed.includes(today);
          return {
            ...h,
            completedDates: isDone 
              ? completed.filter((d: string) => d !== today) 
              : [...completed, today]
          };
        }
        return h;
      });
      saveHabitsToDisk(updated);
      return updated;
    });
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return { 
    habits, 
    addHabit, 
    updateHabit, 
    deleteHabit, 
    toggleHabitCompletion, 
    loading, 
    isDarkMode, 
    toggleTheme 
  };
};