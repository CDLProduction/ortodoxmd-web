// Calea fisierului: src/pages/RadioPage.tsx

import { Play, Pause } from 'lucide-react';
import { useState } from 'react';

const posturiRadio = [{ nume: "Radio Trinitas" }, { nume: "Radio Renașterea" }];

export default function RadioPage() {
    const [playing, setPlaying] = useState(false);
    const [currentStation, setCurrentStation] = useState(posturiRadio[0].nume);

    return (
        <div>
            <h1 className="font-serif text-4xl font-bold mb-6">Radio Online</h1>
            <div className="max-w-md mx-auto bg-light-card dark:bg-dark-card p-8 rounded-xl border shadow-lg">
                <div className="text-center mb-6">
                    <p className="text-sm text-light-subtle dark:text-dark-subtle">ASCULȚI ACUM</p>
                    <h2 className="font-serif text-2xl font-bold">{currentStation}</h2>
                </div>
                <div className="flex items-center justify-center">
                    <button onClick={() => setPlaying(!playing)} className="p-4 bg-light-accent dark:bg-dark-accent text-white dark:text-dark-background rounded-full shadow-lg">
                        {playing ? <Pause size={32} /> : <Play size={32} />}
                    </button>
                </div>
            </div>
        </div>
    );
}
