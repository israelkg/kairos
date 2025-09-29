import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

const MY_DAY_STORAGE_KEY = 'myDayTasks';

const getTodayString = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

interface MyDayContextType {
  isTaskInMyDay: (taskId: string) => boolean;
  addToMyDay: (taskId: string) => void;
  removeFromMyDay: (taskId: string) => void;
  isLoading: boolean;
  myDayTaskIds: string[]; 
}

const MyDayContext = createContext<MyDayContextType | undefined>(undefined);

export const MyDayProvider = ({ children }: { children: ReactNode }) => {
  const [myDayTaskIds, setMyDayTaskIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedData = localStorage.getItem(MY_DAY_STORAGE_KEY);
      if (storedData) {
        const { date, ids } = JSON.parse(storedData);
        if (date === getTodayString()) {
          setMyDayTaskIds(ids);
        } else {
          localStorage.removeItem(MY_DAY_STORAGE_KEY);
        }
      }
    } catch (error) {
      console.error("Failed to load 'My Day' tasks from localStorage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateStorage = (ids: string[]) => {
    try {
      const dataToStore = { date: getTodayString(), ids: ids };
      localStorage.setItem(MY_DAY_STORAGE_KEY, JSON.stringify(dataToStore));
    } catch (error) {
      console.error("Failed to save 'My Day' tasks to localStorage", error);
    }
  };

  const addToMyDay = useCallback((taskId: string) => {
    setMyDayTaskIds(prevIds => {
      if (prevIds.includes(taskId)) return prevIds;
      const newIds = [...prevIds, taskId];
      updateStorage(newIds);
      return newIds;
    });
  }, []);

  const removeFromMyDay = useCallback((taskId: string) => {
    setMyDayTaskIds(prevIds => {
      const newIds = prevIds.filter(id => id !== taskId);
      updateStorage(newIds);
      return newIds;
    });
  }, []);

  const isTaskInMyDay = useCallback((taskId: string) => {
    return myDayTaskIds.includes(taskId);
  }, [myDayTaskIds]);

  const value = { 
    isTaskInMyDay, 
    addToMyDay, 
    removeFromMyDay, 
    isLoading, 
    myDayTaskIds
  };

  return <MyDayContext.Provider value={value}>{children}</MyDayContext.Provider>;
};

export const useMyDayTasks = () => {
  const context = useContext(MyDayContext);
  if (context === undefined) {
    throw new Error('useMyDayTasks must be used within a MyDayProvider');
  }
  return context;
};