// Calea fisierului: src/pages/CartiAudioPage.tsx
// Nota: API-ul nu ofera o lista de carti, deci pagina ramane statica cu un player exemplu.

import { useState, useRef } from 'react';
import { getAudiobookStreamUrl } from '../api/apiService';
import { PlayCircle, PauseCircle } from 'lucide-react';

export default function CartiAudioPage() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const handlePlay = (audiobookId: number) => {
        if (audioRef.current) {
            if (!isPlaying) {
                audioRef.current.src = getAudiobookStreamUrl(audiobookId);
                audioRef.current.play();
                setIsPlaying(true);
            } else {
                audioRef.current.pause();
                setIsPlaying(false);
            }
        }
    };

    return (
        <div>
            <h1 className="font-serif text-4xl font-bold mb-6">Bibliotecă Audio</h1>
            <div className="bg-light-card dark:bg-dark-card p-6 rounded-lg border">
                <h2 className="font-serif text-2xl font-bold">Exemplu: Evanghelia după Ioan</h2>
                <p className="text-light-subtle dark:text-dark-subtle">Apasă pentru a asculta Capitolul 1</p>
                <button onClick={() => handlePlay(1)} className="mt-4 text-light-accent dark:text-dark-accent">
                    {isPlaying ? <PauseCircle size={48} /> : <PlayCircle size={48} />}
                </button>
            </div>
            <audio ref={audioRef} onEnded={() => setIsPlaying(false)} />
        </div>
    );
}
