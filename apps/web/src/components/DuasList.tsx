import { useState } from 'react';

interface Dua { id: string; title: string; title_ar: string; arabic: string; translation_en: string; translation_ur: string; category: string; reference?: string; }

const mockDuas: Dua[] = [
  { id: '1', title: 'Morning Dua', title_ar: 'دعاء الصباح', arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ...', translation_en: 'We have entered the morning and the dominion belongs to Allah...', translation_ur: 'ہم صبح ہوگئے اور بادشاہی اللہ کی ہے...', category: 'Daily', reference: 'Hisn al-Muslim' },
  { id: '2', title: 'Evening Dua', title_ar: 'دعاء المساء', arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ...', translation_en: 'We have entered the evening and the dominion belongs to Allah...', translation_ur: 'ہم شام ہوگئے اور بادشاہی اللہ کی ہے...', category: 'Daily', reference: 'Hisn al-Muslim' },
  { id: '3', title: 'Dua for Parents', title_ar: 'دعاء للوالدين', arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', translation_en: 'My Lord, have mercy upon them as they brought me up when I was small.', translation_ur: 'میرے رب، ان پر رحم کر جیسا کہ انہوں نے مجھے بچپن میں پالا تھا۔', category: 'Family', reference: 'Quran 17:24' },
];

export default function DuasList() {
  const [category, setCategory] = useState('All');
  const [lang, setLang] = useState<'en' | 'ur'>('en');
  const categories = ['All', ...new Set(mockDuas.map(d => d.category))];

  return (
    <div class="space-y-6">
      <div class="flex flex-wrap gap-3">
        {categories.map(c => <button key={c} onClick={() => setCategory(c)} class={`px-4 py-2 rounded-lg text-sm font-medium transition ${category === c ? 'bg-olive-primary text-white' : 'bg-olive-light text-olive-dark hover:bg-olive-mid'}`}>{c}</button>)}
      </div>
      <div class="flex gap-3 mb-4">
        <select value={lang} onChange={e => setLang(e.target.value as any)} class="input w-40"><option value="en">English</option><option value="ur">Urdu</option></select>
      </div>
      <div class="space-y-4">
        {mockDuas.filter(d => category === 'All' || d.category === category).map(d => (
          <article key={d.id} class="card p-6">
            <div class="flex items-start justify-between gap-4 mb-3">
              <div><h3 class="font-serif text-lg font-semibold text-olive-dark">{d.title}</h3><p class="font-arabic text-gold">{d.title_ar}</p></div>
              <span class="px-3 py-1 bg-olive-light text-olive-dark text-xs font-medium rounded-full">{d.category}</span>
            </div>
            <div class="font-arabic text-lg leading-loose mb-3 text-olive-dark" dir="rtl">{d.arabic}</div>
            <p class="text-olive-mid leading-relaxed">{lang === 'en' ? d.translation_en : d.translation_ur}</p>
            {d.reference && <p class="text-sm text-olive-mid mt-2 font-mono">Ref: {d.reference}</p>}
          </article>
        ))}
      </div>
    </div>
  );
}
