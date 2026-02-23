'use client';

import { useState } from 'react';

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CalendarModal({ isOpen, onClose }: CalendarModalProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  if (!isOpen) return null;
  
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Previous month days
    const prevMonth = new Date(year, month - 1, 0);
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        day: prevMonth.getDate() - i,
        isCurrentMonth: false,
        isToday: false
      });
    }
    
    // Current month days
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = year === today.getFullYear() && month === today.getMonth() && day === today.getDate();
      days.push({
        day,
        isCurrentMonth: true,
        isToday
      });
    }
    
    // Next month days
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      days.push({
        day,
        isCurrentMonth: false,
        isToday: false
      });
    }
    
    return days;
  };
  
  const goToPrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };
  
  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };
  
  const days = getDaysInMonth(currentDate);
  
  return (
    <div className="absolute top-full right-0 mt-2 bg-white rounded-2xl w-[320px] border border-[#e8e8e8] shadow-xl z-50">
      <div className="date-range-picker">
        <div className="picker-topbar flex justify-between items-center p-4 border-b border-[#e8e8e8]">
          <div className="picker-title text-base font-semibold text-[#1a1a1a]">Select date range</div>
          <div className="picker-nav flex gap-2">
            <button onClick={goToPrevMonth} className="w-8 h-8 flex items-center justify-center border border-[#e0e0e0] bg-white hover:bg-[#f5f5f5] rounded-lg text-[#6b7280] transition-all duration-200 text-base">‹</button>
            <button onClick={goToNextMonth} className="w-8 h-8 flex items-center justify-center border border-[#e0e0e0] bg-white hover:bg-[#f5f5f5] rounded-lg text-[#6b7280] transition-all duration-200 text-base">›</button>
          </div>
        </div>
        
        <div className="picker-calendars p-4">
          <div className="picker-calendar">
            <div className="picker-month-header text-center font-semibold text-[#1a1a1a] mb-3 text-base">{monthNames[currentDate.getMonth()]} / {currentDate.getFullYear()}</div>
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-xs font-semibold text-[#6b7280] py-2 w-8 uppercase">Mo</th>
                  <th className="text-xs font-semibold text-[#6b7280] py-2 w-8 uppercase">Tu</th>
                  <th className="text-xs font-semibold text-[#6b7280] py-2 w-8 uppercase">We</th>
                  <th className="text-xs font-semibold text-[#6b7280] py-2 w-8 uppercase">Th</th>
                  <th className="text-xs font-semibold text-[#6b7280] py-2 w-8 uppercase">Fr</th>
                  <th className="text-xs font-semibold text-[#6b7280] py-2 w-8 uppercase">Sa</th>
                  <th className="text-xs font-semibold text-[#6b7280] py-2 w-8 uppercase">Su</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 6 }).map((_, weekIndex) => (
                  <tr key={weekIndex}>
                    {days.slice(weekIndex * 7, weekIndex * 7 + 7).map((dayObj, dayIndex) => (
                      <td key={dayIndex} className="text-center p-0.5">
                        <button 
                          onClick={onClose}
                          className={`w-8 h-8 text-sm rounded-lg transition-colors ${
                            dayObj.isToday 
                              ? 'bg-[#2d2d2d] text-white font-semibold'
                              : dayObj.isCurrentMonth
                                ? 'text-[#1a1a1a] hover:bg-[#f3f4f6]'
                                : 'text-[#9ca3af] hover:bg-[#f3f4f6]'
                          }`}
                        >
                          {dayObj.day}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="picker-footer flex justify-end gap-3 p-4 border-t border-[#e8e8e8]">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm bg-[#2d2d2d] text-white rounded-lg hover:bg-[#1a1a1a] transition-colors font-medium"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}