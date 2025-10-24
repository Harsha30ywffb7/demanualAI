'use client';

import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useEvents } from '@/contexts/EventContext';

export const useAuthEvents = () => {
  const { user } = useAuth();
  const { setCurrentUser, clearUserEvents } = useEvents();

  useEffect(() => {
    if (user) {
      // User logged in - set current user for event context
      setCurrentUser(user.uid);
    } else {
      // User logged out - clear events and reset user
      clearUserEvents();
    }
  }, [user]); // Only depend on user, not the functions
};
