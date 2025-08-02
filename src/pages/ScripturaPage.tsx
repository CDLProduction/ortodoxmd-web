// Calea fisierului: src/pages/ScripturaPage.tsx

import { useState, useEffect } from 'react';
import { getFullBible } from '../api/apiService';
import { BibleBookDTO, BibleChapterDTO } from '../types';

export default function ScripturaPage() {
    const [bible, setBible] = useState<BibleBookDTO[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedBook, setSelectedBook] = useState<BibleBookDTO | null>(null);
    const [selectedChapter, setSelectedChapter] = useState<BibleChapterDTO | null>(null);

    useEffect(() => {
        getFullBible()
            .then(data => {
                setBible(data);
                if (data.length > 0) {
                    // Cautam "Evanghelia după Matei" ca stare initiala
                    const matei = data.find(b => b.nameRo.includes("Matei"));
                    const carteInitiala = matei || data.find(b => b.testamentId === 2) || data[0];
                    
                    if (carteInitiala) {
                        setSelectedBook(carteInitiala);
                        if (carteInitiala.chapters.length > 0) {
                            setSelectedChapter(carteInitiala.chapters[0]);
                        }
                    }
                }
            })
            .catch(err => console.error("Eroare la preluarea Bibliei:", err))
            .finally(() => setLoading(false));
    }, []);
    
    const handleBookChange = (bookId: number) => {
        const book = bible.find(b => b.id === bookId);
        if (book) {
            setSelectedBook(book);
            setSelectedChapter(book.chapters[0] || null);
        }
    };

    const handleChapterChange = (chapterNumber: number) => {
        const chapter = selectedBook?.chapters.find(c => c.chapterNumber === chapterNumber);
        if (chapter) {
            setSelectedChapter(chapter);
        }
    }

    if (loading) {
        return <div className="text-center p-8"><h1 className="font-serif text-2xl">Se încarcă Sfânta Scriptură...</h1><p>Acest proces poate dura câteva momente.</p></div>;
    }

    return (
        <div>
            <h1 className="font-serif text-4xl font-bold mb-6">Sfânta Scriptură</h1>
            <div className="grid md:grid-cols-2 gap-4 bg-light-card dark:bg-dark-card p-4 rounded-lg border border-light-border dark:border-dark-border mb-8 sticky top-4 z-10">
                {/* Selector Carte */}
                <select 
                    value={selectedBook?.id || ''} 
                    onChange={e => handleBookChange(Number(e.target.value))} 
                    className="w-full p-2 rounded-md bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border"
                >
                    <optgroup label="Noul Testament">
                        {bible.filter(b => b.testamentId === 2).map(b => <option key={b.id} value={b.id}>{b.nameRo}</option>)}
                    </optgroup>
                    <optgroup label="Vechiul Testament">
                        {bible.filter(b => b.testamentId === 1).map(b => <option key={b.id} value={b.id}>{b.nameRo}</option>)}
                    </optgroup>
                </select>
                
                {/* Selector Capitol */}
                <select 
                    value={selectedChapter?.chapterNumber || ''} 
                    onChange={e => handleChapterChange(Number(e.target.value))} 
                    className="w-full p-2 rounded-md bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border"
                >
                    {selectedBook?.chapters.map(c => <option key={c.chapterNumber} value={c.chapterNumber}>Capitolul {c.chapterNumber}</option>)}
                </select>
            </div>
            
            <div className="bg-light-card dark:bg-dark-card p-6 rounded-lg border border-light-border dark:border-dark-border">
                <h2 className="font-serif text-3xl font-bold text-light-secondary dark:text-dark-secondary">{selectedBook?.nameRo} - Capitolul {selectedChapter?.chapterNumber}</h2>
                <div className="mt-4 space-y-2 font-serif text-lg leading-relaxed">
                    {selectedChapter?.verses.map(v => (
                        <p key={v.id}>
                            <sup className="font-bold text-light-subtle dark:text-dark-subtle mr-1">{v.verseNumber}</sup> 
                            {v.textRo}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}
