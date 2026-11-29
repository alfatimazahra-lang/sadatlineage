import { useState, useEffect } from 'react';

interface Surah { number: number; name: string; name_ar: string; name_en: string; revelation_type: string; verses_count: number; bismillah: boolean; }

export default function QuranReader() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<number | null>(null);
  const [verses, setVerses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [translation, setTranslation] = useState<'en' | 'ur' | 'hi'>('en');

  useEffect(() => {
    fetch('/data/quran/surahs.json').then(r => r.json()).then(data => { setSurahs(data); setLoading(false); });
  }, []);

  useEffect(() => {
    if (selectedSurah) {
      fetch(`/data/quran/${selectedSurah}.json`).then(r => r.json()).then(data => setVerses(data.verses || []));
    }
  }, [selectedSurah]);

  if (loading) return <div class="flex items-center justify-center h-64"><div class="animate-spin rounded-full h-12 w-12 border-4 border-olive-primary border-t-transparent"></div></div>;

  return (
    <div class="flex h-[600px] overflow-hidden">
      <aside class="w-64 md:w-72 bg-white border-r border-border-color overflow-y-auto p-4">
        <h3 class="font-serif text-lg font-semibold text-olive-dark mb-4">Surahs</h3>
        <input type="text" placeholder="Search surah..." class="input mb-4" onChange={e => {}} />
        <ul class="space-y-1">
          {surahs.map(s => (
            <li key={s.number}>
              <button onClick={() => setSelectedSurah(s.number)} class={`w-full text-left p-3 rounded-lg transition ${selectedSurah === s.number ? 'bg-olive-primary text-white' : 'hover:bg-olive-light'}`}>
                <div class="flex items-center justify-between">
                  <span class="font-mono text-sm">{s.number}</span>
                  <span class="font-arabic">{s.name_ar}</span>
                </div>
                <div class="text-xs opacity-75 mt-1">{s.name_en} • {s.verses_count} verses</div>
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <main class="flex-1 p-6 overflow-y-auto">
        {selectedSurah ? (
          <div>
            <header class="mb-6"><h2 class="font-serif text-2xl font-bold text-olive-dark flex items-center gap-2"><span class="font-arabic text-gold">{surahs.find(s => s.number === selectedSurah)?.name_ar}</span><span class="text-olive-mid">{surahs.find(s => s.number === selectedSurah)?.name_en}</span></h2><div class="flex gap-2 mt-2"><select value={translation} onChange={e => setTranslation(e.target.value as any)} class="input w-40"><option value="en">English</option><option value="ur">Urdu</option><option value="hi">Hindi</option></select></div></header>
            <div class="space-y-4">
              {verses.map((v: any) => (
                <div key={v.id} class="card p-4">
                  <div class="flex items-start gap-4">
                    <span class="font-mono text-olive-primary shrink-0 w-12 text-center">{v.verse_number}</span>
                    <div class="flex-1">
                      <p class="font-arabic text-xl leading-loose mb-2 text-olive-dark" dir="rtl">{v.text_ar}</p>
                      <p class="text-olive-mid leading-relaxed">{translation === 'en' ? v.text_en : translation === 'ur' ? v.text_ur : v.text_hi}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div class="text-center py-16"><span class="text-6xl mb-4 block">📖</span><h3 class="font-serif text-2xl text-olive-dark mb-2">Select a Surah</h3><p class="text-olive-mid">Choose from the sidebar to start reading</p></div>
        )}
      </main>
    </div>
  );
}
