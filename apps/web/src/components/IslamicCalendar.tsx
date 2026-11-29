import { useState, useEffect } from 'react';

interface HijriDate { day: number; month: number; year: number; monthName: string; monthNameAr: string; }

export default function IslamicCalendar() {
  const [hijri, setHijri] = useState<HijriDate | null>(null);
  const [events, setEvents] = useState<Record<string, string[]>>({});

  useEffect(() => {
    fetch('https://api.aladhan.com/v1/gToH').then(r => r.json()).then(d => {
      const data = d.data.hijri;
      setHijri({ day: data.day, month: data.month.number, year: data.year, monthName: data.month.en, monthNameAr: data.month.ar });
    });
    fetch('https://api.aladhan.com/v1/calendar?latitude=28.6139&longitude=77.2090&method=2').then(r => r.json()).then(d => {
      const cal: Record<string, string[]> = {};
      d.data.forEach((day: any) => { const key = `${day.date.gregorian.day}-${day.date.gregorian.month}`; if (!cal[key]) cal[key] = []; if (day.hijri.holidays?.length) day.hijri.holidays.forEach((h: string) => cal[key].push(h)); });
      setEvents(cal);
    });
  }, []);

  const gregorianToday = new Date();
  const todayKey = `${gregorianToday.getDate()}-${gregorianToday.getMonth() + 1}`;
  const todayEvents = events[todayKey] || [];

  return (
    <div class="max-w-xl mx-auto space-y-6">
      {hijri && (
        <article class="card p-6 text-center">
          <p class="text-sm text-olive-mid mb-1">Hijri Date</p>
          <h2 class="font-serif text-4xl font-bold text-olive-dark mb-2">{hijri.day} {hijri.monthName} {hijri.year} AH</h2>
          <p class="font-arabic text-2xl text-gold">{hijri.day} {hijri.monthNameAr} {hijri.year} ھ</p>
        </article>
      )}
      <article class="card p-6">
        <h3 class="font-serif text-lg font-semibold text-olive-dark mb-4">Today's Islamic Events</h3>
        {todayEvents.length > 0 ? (
          <ul class="space-y-2">{todayEvents.map((e, i) => <li key={i} class="flex items-center gap-3 p-3 bg-gold-light rounded-lg"><span class="text-xl">📅</span><span class="text-olive-dark">{e}</span></li>)}</ul>
        ) : (
          <p class="text-olive-mid text-center py-4">No special events today</p>
        )}
      </article>
      <article class="card p-6">
        <h3 class="font-serif text-lg font-semibold text-olive-dark mb-4">Upcoming Important Dates</h3>
        <ul class="space-y-2">
          <li class="flex justify-between p-3 bg-cream rounded-lg border border-border-color"><span class="font-medium text-olive-dark">1 Ramadan</span><span class="text-gold font-mono">Start of Fasting</span></li>
          <li class="flex justify-between p-3 bg-cream rounded-lg border border-border-color"><span class="font-medium text-olive-dark">10 Muharram</span><span class="text-gold font-mono">Ashura</span></li>
          <li class="flex justify-between p-3 bg-cream rounded-lg border border-border-color"><span class="font-medium text-olive-dark">12 Rabi al-Awwal</span><span class="text-gold font-mono">Mawlid</span></li>
          <li class="flex justify-between p-3 bg-cream rounded-lg border border-border-color"><span class="font-medium text-olive-dark">27 Rajab</span><span class="text-gold font-mono">Isra wal Mi'raj</span></li>
        </ul>
      </article>
    </div>
  );
}
