// Calea fisierului: src/pages/ApologeticaPage.tsx

import { useState, useEffect } from 'react';
import { getApologeticsByCategory } from '../api/apiService';
import { ApologeticsItem } from '../types';
import { ChevronRight } from 'lucide-react';

export default function ApologeticaPage() {
    const [items, setItems] = useState<ApologeticsItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { 
        // Exemplu cu categoria ICOANE. Se poate adauga un selector.
        getApologeticsByCategory("ICOANE")
            .then(setItems)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    return (
        <div>
            <h1 className="font-serif text-4xl font-bold">Apologetică</h1>
            <p className="text-lg text-light-subtle dark:text-dark-subtle mt-2 mb-8">Răspunsuri la întrebări frecvente.</p>
            <div className="space-y-4">
                {loading ? <p>Se încarcă...</p> : items.map(item => (
                    <details key={item.id} className="bg-light-card dark:bg-dark-card border rounded-lg p-1 group">
                        <summary className="font-serif text-xl font-bold p-4 cursor-pointer list-none flex justify-between items-center">
                            {item.questionRo}
                            <ChevronRight className="transform transition-transform duration-300 group-open:rotate-90" />
                        </summary>
                        <div className="p-4 pt-0"><p>{item.answerRo}</p></div>
                    </details>
                ))}
            </div>
        </div>
    );
}
