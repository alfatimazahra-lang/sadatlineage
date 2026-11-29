import { useState, useEffect } from 'react';

const DHIKR = [
  { id: 'subhanallah', label: 'Subhan Allah', arabic: 'سُبْحَانَ اللَّهِ', count: 33, reward: 'Forgiveness of sins' },
  { id: 'alhamdulillah', label: 'Alhamdulillah', arabic: 'الْحَمْدُ لِلَّهِ', count: 33, reward: 'Gratitude accepted' },
  { id: 'allahuakbar', label: 'Allahu Akbar', arabic: 'اللَّهُ أَكْبَرُ', count: 34, reward: 'Rank elevated' },
  { id: 'last', label: 'La ilaha illa Allah', arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ', count: 100, reward: 'Paradise guaranteed' },
];

export default function TasbeehCounter() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('tasbeeh_counts');
    if (saved) { const parsed = JSON.parse(saved); setCounts(parsed); setTotal(Object.values(parsed).reduce((a, b) => a + b, 0)); }
  }, []);

  useEffect(() => { localStorage.setItem('tasbeeh_counts', JSON.stringify(counts)); }, [counts]);

  const increment = (id: string) => { setCounts(c => { const next = (c[id] || 0) + 1; setTotal(t => t + 1); return { ...c, [id]: next }; }); };
  const decrement = (id: string) => { setCounts(c => { const next = Math.max((c[id] || 0) - 1, 0); setTotal(t => Math.max(t - 1, 0)); return { ...c, [id]: next }; }); };
  const reset = () => { if (confirm('Reset all counters?')) { setCounts({}); setTotal(0); } };

  return (
    <div class="max-w-xl mx-auto space-y-6">
      <div class="card p-6 text-center"><h3 class="font-serif text-xl font-semibold text-olive-dark mb-2">Total Count</h3><p class="text-5xl font-bold text-olive-primary font-mono">{total.toLocaleString()}</p></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {DHIKR.map(d => (
          <article key={d.id} class="card p-6 text-center">
            <h4 class="font-serif text-lg font-semibold text-olive-dark mb-1">{d.label}</h4>
            <p class="font-arabic text-gold text-xl mb-3">{d.arabic}</p>
            <p class="text-sm text-olive-mid mb-4">Target: {d.count} • Reward: {d.reward}</p>
            <div class="flex items-center justify-center gap-4">
              <button onClick={() => decrement(d.id)} class="w-12 h-12 rounded-full bg-red-100 text-red-600 font-bold text-xl hover:bg-red-200 transition">−</button>
              <span class="font-mono text-3xl font-bold text-olive-dark min-w-[80px] text-center">{counts[d.id] || 0} / {d.count}</span>
              <button onClick={() => increment(d.id)} class="w-12 h-12 rounded-full bg-green-100 text-green-600 font-bold text-xl hover:bg-green-200 transition">+</button>
            </div>
            <div class="w-full h-2 bg-olive-light rounded-full mt-3 overflow-hidden"><div class="h-full bg-olive-primary transition-all duration-300" style={{ width: `${Math.min(((counts[d.id] || 0) / d.count) * 100, 100)}%` }}></div></div>
          </article>
        ))}
      </div>
      <button onClick={reset} class="btn-outline w-full">Reset All Counters</button>
    </div>
  );
}
