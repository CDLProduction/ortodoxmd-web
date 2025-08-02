// Calea fisierului: src/components/CalendarDayCell.tsx
// Componenta individuala pentru fiecare zi din grila calendarului.

import { useState, useEffect } from 'react';
import { getCalendarDay } from '../api/apiService';
import { CalendarDay } from '../types';

interface CalendarDayCellProps {
  date: Date | null;
  isCurrentMonth: boolean;
}

const formatDateForApi = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export const CalendarDayCell = ({ date, isCurrentMonth }: CalendarDayCellProps) => {
  const [dayData, setDayData] = useState<CalendarDay | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (date && isCurrentMonth) {
      const fetchDayData = async () => {
        setLoading(true);
        try {
          const data = await getCalendarDay(formatDateForApi(date));
          setDayData(data);
        } catch (error) {
          console.error(`Failed to fetch data for ${formatDateForApi(date)}`, error);
        } finally {
          setLoading(false);
        }
      };
      fetchDayData();
    } else {
      setLoading(false);
    }
  }, [date, isCurrentMonth]);

  if (!date) {
    return <div className="p-3 min-h-[120px] border-r border-b border-light-border dark:border-dark-border bg-light-background dark:bg-dark-background"></div>;
  }

  const dayNumber = date.getDate();
  const isToday = new Date().toDateString() === date.toDateString();

  let cellClasses = "p-3 min-h-[120px] border-r border-b border-light-border dark:border-dark-border transition-colors duration-200";
  if (!isCurrentMonth) {
    cellClasses += " bg-light-background dark:bg-dark-background text-light-subtle dark:text-dark-subtle";
  } else {
    cellClasses += " hover:bg-light-border dark:hover:bg-dark-border cursor-pointer";
  }

  let dayNumberClasses = "font-serif font-bold";
  if (isToday) {
    dayNumberClasses += " bg-light-accent dark:bg-dark-accent text-white dark:text-dark-background rounded-full w-7 h-7 flex items-center justify-center";
  }
  if (dayData?.summaryTitleRo.includes("✝")) {
    dayNumberClasses += " text-light-highlight dark:text-dark-highlight";
  }

  return (
    <div className={cellClasses}>
      <div className={dayNumberClasses}>{dayNumber}</div>
      {isCurrentMonth && !loading && dayData && (
        <div className="text-xs mt-1 text-left space-y-1">
          {dayData.summaryTitleRo && <p className="font-semibold">{dayData.summaryTitleRo}</p>}
          {dayData.isFastingDay && <p className="text-light-secondary dark:text-dark-secondary">{dayData.fastingDescriptionRo}</p>}
        </div>
      )}
    </div>
  );
};
