// Calea fisierului: src/pages/HartaPage.tsx

import { useState, useEffect } from 'react';
import { getMonasteries } from '../api/apiService';
import { Monastery } from '../types';
import { MapPin } from 'lucide-react';

export default function HartaPage() {
    const [monasteries, setMonasteries] = useState<Monastery[]>([]);
    useEffect(() => { getMonasteries().then(setMonasteries).catch(console.error) }, []);

    return (
        <div>
            <h1 className="font-serif text-4xl font-bold mb-6">Harta Mănăstirilor</h1>
            <div className="flex flex-col md:flex-row gap-8">
                <aside className="md:w-1/3 h-[600px] overflow-y-auto pr-2">
                    <div className="space-y-2">{monasteries.map(m => (
                        <div key={m.id} className="p-4 bg-light-card dark:bg-dark-card rounded-lg border flex items-start gap-3 cursor-pointer hover:border-light-accent dark:hover:border-dark-accent">
                            <MapPin className="text-light-accent dark:text-dark-accent mt-1 flex-shrink-0" />
                            <div>
                                <p className="font-bold">{m.nameRo}</p>
                                <p className="text-sm text-light-subtle dark:text-dark-subtle">{m.descriptionRo.substring(0, 50)}...</p>
                            </div>
                        </div>
                    ))}</div>
                </aside>
                <main className="md:w-2/3 h-[600px] rounded-lg overflow-hidden">
                    <div className="w-full h-full bg-light-border dark:bg-dark-border flex items-center justify-center text-center p-4">
                        <p>Componenta de hartă interactivă (ex: Leaflet) va fi implementată aici.</p>
                    </div>
                </main>
            </div>
        </div>
    );
}
