// Calea fisierului: src/pages/RanduialaPage.tsx

import { useState, useEffect } from 'react';
import { getSacramentsByCategory } from '../api/apiService';
import { Sacrament } from '../types';

export default function RanduialaPage() {
    const [taina, setTaina] = useState<Sacrament[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getSacramentsByCategory("TAINA")
            .then(data => setTaina(data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div>
            <h1 className="font-serif text-4xl font-bold">Rânduiala Bisericească</h1>
            <p className="text-lg text-light-subtle dark:text-dark-subtle mt-2 mb-8">Descrierea Sfintelor Taine.</p>
            <div className="space-y-8">
                {loading ? <p>Se încarcă...</p> : taina.map(item => (
                    <div key={item.id} className="bg-light-card dark:bg-dark-card p-6 rounded-lg border">
                        <h2 className="font-serif text-3xl font-bold text-light-secondary dark:text-dark-secondary">{item.titleRo}</h2>
                        <p className="mt-4 text-lg leading-relaxed">{item.descriptionRo}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
