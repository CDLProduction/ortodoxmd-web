import { Quote } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getCalendarDay } from '../api/apiService';
import { CalendarDay } from '../types';

// Functie ajutatoare pentru a obtine data de azi in format YYYY-MM-DD
const getTodayDateString = () => new Date().toISOString().split('T')[0];

export default function HomePage() {
  const [calendarData, setCalendarData] = useState<CalendarDay | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getCalendarDay(getTodayDateString())
      .then(data => {
        console.log('Raw calendar data:', data); // Debug log
        setCalendarData(data);
      })
      .catch(err => {
        console.error("Eroare la preluarea datelor din calendar:", err);
        setError("Serviciul de calendar este momentan indisponibil.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const renderCalendarSection = () => {
    if (loading) {
      return <div className="text-center p-8">Se încarcă datele pentru astăzi...</div>;
    }
    if (error || !calendarData) {
      return <div className="text-center p-8 text-light-highlight dark:text-dark-highlight">{error || "Datele nu au putut fi încărcate."}</div>;
    }
    const date = new Date(calendarData.date + 'T00:00:00'); // Asiguram parsarea corectă a datei

    return (
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-light-card dark:bg-dark-card p-6 rounded-lg flex flex-col items-center justify-center text-center border border-light-border dark:border-dark-border">
          <p className="font-serif text-6xl font-bold">{date.getDate()}</p>
          <p className="font-serif text-2xl text-light-secondary dark:text-dark-secondary capitalize">
            {date.toLocaleString('ro-RO', { month: 'long' })}
          </p>
        </div>
        <div className="md:col-span-2 bg-light-card dark:bg-dark-card p-6 rounded-lg border border-light-border dark:border-dark-border">
          <h3 className="font-serif text-2xl font-bold">{calendarData.summaryTitleRo}</h3>
          <p className="mt-2 text-light-subtle dark:text-dark-subtle">
            {calendarData.fastingDescriptionRo}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-12">
      <section className="text-center p-8 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border">
        <h1 className="font-serif text-4xl font-bold text-light-accent dark:text-dark-accent">
          Binecuvântare și Pace
        </h1>
        <p className="mt-2 text-lg">
          O platformă digitală dedicată credinței ortodoxe.
        </p>
      </section>
     
      <section>
        <h2 className="font-serif text-3xl font-bold text-light-secondary dark:text-dark-secondary mb-4">Astăzi în Calendar</h2>
        {renderCalendarSection()}
      </section>
     
      <section>
        <h2 className="font-serif text-3xl font-bold text-light-secondary dark:text-dark-secondary mb-4">Cuvântul Zilei</h2>
        <div className="bg-light-card dark:bg-dark-card p-6 rounded-lg border-l-4 border-light-accent dark:border-dark-accent">
          <Quote className="text-light-accent dark:text-dark-accent mb-2" />
          <blockquote className="text-xl italic">
            "Căci zic vouă: Bucurie se face îngerilor lui Dumnezeu pentru un păcătos care se pocăiește."
          </blockquote>
          <p className="text-right mt-2 font-semibold">- Luca 15, 10</p>
        </div>
      </section>
    </div>
  );
}