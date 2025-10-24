'use client';

import React from 'react';
import { format, isSameDay } from 'date-fns';
import { useEvents } from '@/contexts/EventContext';
import { Event } from '@/types/event';

interface DayViewProps {
  currentDate: Date;
  onDateClick: (date: Date) => void;
  onEventClick: (event: Event) => void;
}

export const DayView: React.FC<DayViewProps> = ({
  currentDate,
  onDateClick,
  onEventClick,
}) => {
  const { getEventsForDate } = useEvents();

  const dayEvents = getEventsForDate(currentDate);
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="flex-1 bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {format(currentDate, 'EEEE, MMMM d, yyyy')}
            </h2>
            <p className="text-gray-600 mt-1">
              {dayEvents.length} event{dayEvents.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={() => onDateClick(currentDate)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add Event
          </button>
        </div>
      </div>

      {/* Time grid */}
      <div className="flex">
        {/* Time column */}
        <div className="w-20 bg-gray-50">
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

        {/* Main content area */}
        <div className="flex-1 relative">
          {hours.map((hour) => (
            <div
              key={hour}
              className="h-16 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
              onClick={() => onDateClick(currentDate)}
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
                className="absolute left-2 right-2 rounded-lg p-3 cursor-pointer hover:opacity-80 transition-opacity shadow-sm border-l-4"
                style={{
                  top: `${top}px`,
                  height: `${Math.max(height, 40)}px`,
                  backgroundColor: `${event.color}15`,
                  borderLeftColor: event.color,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onEventClick(event);
                }}
              >
                <div className="text-gray-800 font-medium text-sm">
                  {event.title}
                </div>
                <div className="text-gray-600 text-xs mt-1">
                  {format(new Date(event.startTime), 'h:mm a')} - {format(new Date(event.endTime), 'h:mm a')}
                </div>
                {event.description && (
                  <div className="text-gray-500 text-xs mt-1 truncate">
                    {event.description}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
