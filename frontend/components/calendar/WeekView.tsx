'use client';

import React from 'react';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, addDays } from 'date-fns';
import { useEvents } from '@/contexts/EventContext';
import { Event } from '@/types/event';

interface WeekViewProps {
  currentDate: Date;
  onDateClick: (date: Date) => void;
  onEventClick: (event: Event) => void;
}

export const WeekView: React.FC<WeekViewProps> = ({
  currentDate,
  onDateClick,
  onEventClick,
}) => {
  const { getEventsForDate } = useEvents();

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 });
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 0 });
  const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="flex-1 bg-white">
      {/* Header with days */}
      <div className="grid grid-cols-8 border-b border-gray-200">
        <div className="p-4 text-sm font-medium text-gray-500 bg-gray-50"></div>
        {days.map((day) => {
          const isToday = isSameDay(day, new Date());
          return (
            <div
              key={day.toISOString()}
              className={`p-4 text-center border-l border-gray-200 ${
                isToday ? 'bg-blue-50' : 'bg-white'
              }`}
            >
              <div className="text-sm font-medium text-gray-900">
                {format(day, 'EEE')}
              </div>
              <div
                className={`text-lg font-semibold mt-1 ${
                  isToday
                    ? 'bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto'
                    : 'text-gray-900'
                }`}
              >
                {format(day, 'd')}
              </div>
            </div>
          );
        })}
      </div>

      {/* Time grid */}
      <div className="grid grid-cols-8 divide-x divide-gray-200">
        {/* Time column */}
        <div className="bg-gray-50">
          {hours.map((hour) => (
            <div
              key={hour}
              className="h-16 border-b border-gray-200 flex items-start justify-end pr-2 pt-1"
            >
              <span className="text-xs text-gray-500">
                {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
              </span>
            </div>
          ))}
        </div>

        {/* Day columns */}
        {days.map((day) => {
          const dayEvents = getEventsForDate(day);
          return (
            <div key={day.toISOString()} className="relative">
              {hours.map((hour) => (
                <div
                  key={hour}
                  className="h-16 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                  onClick={() => onDateClick(day)}
                ></div>
              ))}
              
              {/* Events */}
              {dayEvents.map((event) => {
                const startHour = new Date(event.startTime).getHours();
                const startMinute = new Date(event.startTime).getMinutes();
                const endHour = new Date(event.endTime).getHours();
                const endMinute = new Date(event.endTime).getMinutes();
                
                const top = (startHour + startMinute / 60) * 64; // 64px per hour
                const height = ((endHour + endMinute / 60) - (startHour + startMinute / 60)) * 64;
                
                return (
                  <div
                    key={event.id}
                    className="absolute left-1 right-1 rounded-md p-1 text-xs cursor-pointer hover:opacity-80 transition-opacity border-l-2"
                    style={{
                      top: `${top}px`,
                      height: `${Math.max(height, 20)}px`,
                      backgroundColor: `${event.color}20`,
                      borderLeftColor: event.color,
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEventClick(event);
                    }}
                  >
                    <div className="text-gray-800 font-medium truncate">
                      {event.title}
                    </div>
                    <div className="text-gray-600 text-xs truncate">
                      {format(new Date(event.startTime), 'h:mm a')} - {format(new Date(event.endTime), 'h:mm a')}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};
