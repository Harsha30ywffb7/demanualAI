'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Event, CreateEventData, UpdateEventData } from '@/types/event';

interface EventContextType {
  events: Event[];
  addEvent: (eventData: CreateEventData) => void;
  updateEvent: (eventData: UpdateEventData) => void;
  deleteEvent: (eventId: string) => void;
  getEventsForDate: (date: Date) => Event[];
  getEventsForDateRange: (startDate: Date, endDate: Date) => Event[];
  setCurrentUser: (userId: string | null) => void;
  clearUserEvents: () => void;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const useEvents = () => {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
};

export const EventProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  // Get user-specific localStorage key
  const getStorageKey = (userId: string) => `calendar-events-${userId}`;

  // Load events from localStorage when user changes
  useEffect(() => {
    // This will be called when the user changes
    if (currentUserId) {
      const storageKey = getStorageKey(currentUserId);
      const savedEvents = localStorage.getItem(storageKey);
      if (savedEvents) {
        try {
          const parsedEvents = JSON.parse(savedEvents).map((event: any) => ({
            ...event,
            startTime: new Date(event.startTime),
            endTime: new Date(event.endTime),
            createdAt: new Date(event.createdAt),
            updatedAt: new Date(event.updatedAt),
          }));
          setEvents(parsedEvents);
        } catch (error) {
          console.error('Failed to load events from localStorage:', error);
          setEvents([]);
        }
      } else {
        setEvents([]);
      }
    } else {
      // No user logged in, clear events
      setEvents([]);
    }
  }, [currentUserId]);

  // Save events to user-specific localStorage whenever events change
  useEffect(() => {
    if (currentUserId && events.length >= 0) {
      const storageKey = getStorageKey(currentUserId);
      localStorage.setItem(storageKey, JSON.stringify(events));
    }
  }, [events, currentUserId]);

  const addEvent = (eventData: CreateEventData) => {
    const newEvent: Event = {
      id: crypto.randomUUID(),
      ...eventData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setEvents(prev => [...prev, newEvent]);
  };

  const updateEvent = (eventData: UpdateEventData) => {
    setEvents(prev =>
      prev.map(event =>
        event.id === eventData.id
          ? { ...event, ...eventData, updatedAt: new Date() }
          : event
      )
    );
  };

  const deleteEvent = (eventId: string) => {
    setEvents(prev => prev.filter(event => event.id !== eventId));
  };

  const getEventsForDate = (date: Date) => {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    return events.filter(event => {
      const eventStart = new Date(event.startTime);
      const eventEnd = new Date(event.endTime);
      return (
        (eventStart >= startOfDay && eventStart <= endOfDay) ||
        (eventEnd >= startOfDay && eventEnd <= endOfDay) ||
        (eventStart <= startOfDay && eventEnd >= endOfDay)
      );
    });
  };

  const getEventsForDateRange = (startDate: Date, endDate: Date) => {
    return events.filter(event => {
      const eventStart = new Date(event.startTime);
      const eventEnd = new Date(event.endTime);
      return (
        (eventStart >= startDate && eventStart <= endDate) ||
        (eventEnd >= startDate && eventEnd <= endDate) ||
        (eventStart <= startDate && eventEnd >= endDate)
      );
    });
  };

  const setCurrentUser = (userId: string | null) => {
    setCurrentUserId(userId);
  };

  const clearUserEvents = () => {
    if (currentUserId) {
      const storageKey = getStorageKey(currentUserId);
      localStorage.removeItem(storageKey);
    }
    setEvents([]);
    setCurrentUserId(null);
  };

  const value: EventContextType = {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    getEventsForDate,
    getEventsForDateRange,
    setCurrentUser,
    clearUserEvents,
  };

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>;
};
