// Calea fisierului: src/pages/RugaciuniPage.tsx

import { useState, useEffect } from 'react';
import { getPrayersByCategory } from '../api/apiService';
import { Prayer } from '../types';

const categories = [
    { id: "MORNING", name: "De Dimineață" },
    { id: "EVENING", name: "De Seară" },
    { id: "CANON", name: "Canoane" },
    { id: "ACATIST", name: "Acatiste" },
];

export default function RugaciuniPage() {
    const [activeCategory, setActiveCategory] = useState(categories[0].id);
    const [prayers, setPrayers] = useState<Prayer[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        getPrayersByCategory(activeCategory)
            .then(data => setPrayers(data))
            .catch(error => console.error("Error fetching prayers", error))
            .finally(() => setLoading(false));
    }, [activeCategory]);

    return (
        <div>
            <h1 className="font-serif text-4xl font-bold mb-6">Carte de Rugăciuni</h1>
            <div className="flex flex-col md:flex-row gap-8">
                <aside className="md:w-1/4">
                    <h3 className="font-serif text-xl font-bold mb-3">Categorii</h3>
                    <nav>{categories.map(cat => (
                        <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                            className={`w-full text-left p-3 rounded-md mb-2 ${activeCategory === cat.id ? 'bg-light-accent dark:bg-dark-accent text-white dark:text-dark-background font-semibold' : 'bg-light-card dark:bg-dark-card hover:bg-light-border dark:hover:bg-dark-border'}`}>
                            {cat.name}
                        </button>
                    ))}</nav>
                </aside>
                <main className="md:w-3/4">
                    {loading ? <p>Se încarcă...</p> : prayers.map(prayer => (
                        <div key={prayer.id} className="bg-light-card dark:bg-dark-card p-6 rounded-lg mb-6 border">
                            <h2 className="font-serif text-2xl font-bold text-light-secondary dark:text-dark-secondary">{prayer.titleRo}</h2>
                            <p className="mt-4 whitespace-pre-line text-lg leading-relaxed">{prayer.textRo}</p>
                        </div>
                    ))}
                </main>
            </div>
        </div>
    );
}
