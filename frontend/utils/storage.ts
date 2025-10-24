// Utility functions for localStorage management

export const getUserStorageKey = (userId: string) => `calendar-events-${userId}`;

export const clearAllUserData = () => {
  // Clear all calendar-related localStorage data
  const keys = Object.keys(localStorage);
  keys.forEach(key => {
    if (key.startsWith('calendar-events-')) {
      localStorage.removeItem(key);
    }
  });
};

export const getUserEvents = (userId: string) => {
  const storageKey = getUserStorageKey(userId);
  const savedEvents = localStorage.getItem(storageKey);
  if (savedEvents) {
    try {
      return JSON.parse(savedEvents);
    } catch (error) {
      console.error('Failed to parse user events:', error);
      return [];
    }
  }
  return [];
};

export const saveUserEvents = (userId: string, events: any[]) => {
  const storageKey = getUserStorageKey(userId);
  localStorage.setItem(storageKey, JSON.stringify(events));
};
