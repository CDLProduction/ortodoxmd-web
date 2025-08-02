// Calea fisierului: src/pages/VietileSfintilorPage.tsx

import { useState, useEffect } from 'react';
import { getCalendarDay, getIconUrl } from '../api/apiService';
import { SaintSummary } from '../types';

export default function VietileSfintilorPage() {
    const [saints, setSaints] = useState<SaintSummary[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        setLoading(true);
        getCalendarDay(selectedDate)
            .then(data => setSaints(data.saints))
            .catch(error => {
                console.error("Error fetching saints", error);
                setSaints([]); // Golim lista in caz de eroare
            })
            .finally(() => setLoading(false));
    }, [selectedDate]);

    return (
        <div>
            <h1 className="font-serif text-4xl font-bold">Viețile Sfinților și Icoane</h1>
            <div className="my-4">
                <label htmlFor="date-picker" className="block mb-2 font-semibold text-light-subtle dark:text-dark-subtle">Selectează data:</label>
                <input type="date" id="date-picker" value={selectedDate} onChange={e => setSelectedDate(e.target.value)}
                    className="p-2 rounded-md bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border"/>
            </div>
            <div className="space-y-4 mt-6">
                {loading ? <p>Se încarcă sfinții...</p> : 
                 saints.length > 0 ? saints.map(saint => (
                    <div key={saint.id} className="flex items-start gap-4 p-4 bg-light-card dark:bg-dark-card rounded-lg border">
                        <img src={getIconUrl(saint.iconId)} alt={saint.nameAndDescriptionRo} className="w-24 h-24 rounded-md object-cover bg-light-border dark:bg-dark-border"/>
                        <div>
                            <h3 className="font-bold text-lg">{saint.nameAndDescriptionRo}</h3>
                            <p className="text-sm text-light-subtle dark:text-dark-subtle mt-1">{saint.lifeDescriptionRo.substring(0, 150)}...</p>
                        </div>
                    </div>
                )) : <p>Niciun sfânt prăznuit în data selectată.</p>
                }
            </div>
        </div>
    );
}
