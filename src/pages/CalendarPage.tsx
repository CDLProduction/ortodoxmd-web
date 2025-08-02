// Calea fisierului: src/pages/CalendarPage.tsx

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CalendarDayCell } from '../components/CalendarDayCell';

const daysOfWeek = ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă', 'Duminică'];

export default function CalendarPage() {
    const [currentDate, setCurrentDate] = useState(new Date());

    const goToNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    const goToPrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));

    const monthGrid = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDayOfMonth = new Date(year, month, 1);
        const lastDayOfMonth = new Date(year, month + 1, 0);
        const grid = [];
        let dayOfWeek = firstDayOfMonth.getDay();
        if (dayOfWeek === 0) dayOfWeek = 7; // Facem Duminica sa fie 7
        for (let i = 1; i < dayOfWeek; i++) grid.push(null);
        for (let i = 1; i <= lastDayOfMonth.getDate(); i++) grid.push(new Date(year, month, i));
        return grid;
    }, [currentDate]);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <button onClick={goToPrevMonth} className="p-2 rounded-md bg-light-card dark:bg-dark-card border"><ChevronLeft /></button>
                <h1 className="font-serif text-3xl font-bold capitalize">
                    {currentDate.toLocaleString('ro-RO', { month: 'long', year: 'numeric' })}
                </h1>
                <button onClick={goToNextMonth} className="p-2 rounded-md bg-light-card dark:bg-dark-card border"><ChevronRight /></button>
            </div>
            <div className="grid grid-cols-7 text-center bg-light-card dark:bg-dark-card rounded-lg border overflow-hidden">
                {daysOfWeek.map(day => <div key={day} className="font-bold p-3 border-b border-r text-light-subtle dark:text-dark-subtle">{day}</div>)}
                {monthGrid.map((date, index) => (
                    <CalendarDayCell key={date ? date.toString() : `empty-${index}`} date={date} isCurrentMonth={date !== null} />
                ))}
            </div>
        </div>
    );
}
