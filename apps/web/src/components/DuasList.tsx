import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface Dua {
  id: string;
  slug: string;
  title_en: string;
  title_ar: string;
  title_ur: string;
  arabic: string;
  translation_en: string;
  translation_ur: string;
  transliteration: string;
  category_slug: string;
  sub_category_slug: string;
  reference: string;
  recitation_notes: string;
  occasion: string;
  related_personality: string;
  display_order: number;
  is_active: boolean;
}

interface Category {
  slug: string;
  name_en: string;
  name_ar: string;
  name_ur: string;
}

export default function DuasList() {
  const [duas, setDuas] = useState<Dua[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lang, setLang] = useState<'en' | 'ur'>('en');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch duas on mount
  useEffect(() => {
    async function fetchDuas() {
      try {
        setLoading(true);

        // Fetch active duas
        const { data: duasData, error: duasError } = await supabase
          .from('duas')
          .select('*')
          .eq('is_active', true)
          .order('display_order');

        if (duasError) throw duasError;

        // Fetch categories
        const { data: catData, error: catError } = await supabase
          .from('dua_categories')
          .select('slug, name_en, name_ar, name_ur')
          .eq('is_active', true)
          .order('display_order');

        if (catError) throw catError;

        setDuas(duasData || []);
        setCategories(catData || []);
      } catch (err) {
        console.error('Error fetching duas:', err);
        setError('Failed to load duas. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchDuas();
  }, []);

  // Filter duas by selected category
  const filteredDuas = selectedCategory === 'All'
    ? duas
    : duas.filter(d => d.category_slug === selectedCategory);

  // Get unique categories from fetched duas
  const duaCategories = ['All', ...new Set(duas.map(d => d.category_slug))];

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-3 mb-4">
          <select disabled className="input w-40"><option>Loading...</option></select>
        </div>
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="card p-6">
              <div className="h-5 bg-olive-light rounded w-3/4 mb-3"></div>
              <div className="h-8 bg-olive-light rounded w-full mb-2"></div>
              <div className="h-6 bg-olive-light rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card p-6 text-center text-red-600">
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-olive-primary text-white rounded">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-3">
        {duaCategories.map(c => (
          <button
            key={c}
            onClick={() => setSelectedCategory(c)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              selectedCategory === c
                ? 'bg-olive-primary text-white'
                : 'bg-olive-light text-olive-dark hover:bg-olive-mid'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Language Selector */}
      <div className="flex gap-3 mb-4">
        <select
          value={lang}
          onChange={e => setLang(e.target.value as 'en' | 'ur')}
          className="input w-40"
        >
          <option value="en">English</option>
          <option value="ur">Urdu</option>
        </select>
      </div>

      {/* Duas List */}
      <div className="space-y-4">
        {filteredDuas.length === 0 ? (
          <div className="card p-6 text-center text-olive-mid">
            <p>No duas found for this category.</p>
          </div>
        ) : (
          filteredDuas.map(d => (
            <article key={d.id} className="card p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-olive-dark">
                    {d.title_en}
                  </h3>
                  <p className="font-arabic text-gold">{d.title_ar}</p>
                  {d.title_ur && (
                    <p className="font-arabic text-gold text-sm" dir="rtl">
                      {d.title_ur}
                    </p>
                  )}
                </div>
                <span className="px-3 py-1 bg-olive-light text-olive-dark text-xs font-medium rounded-full">
                  {d.category_slug}
                </span>
              </div>

              <div className="font-arabic text-lg leading-loose mb-3 text-olive-dark" dir="rtl">
                {d.arabic}
              </div>

              <p className="text-olive-mid leading-relaxed">
                {lang === 'en' ? d.translation_en : d.translation_ur}
              </p>

              {d.transliteration && (
                <p className="text-sm text-olive-mid mt-2 font-mono" dir="ltr">
                  {d.transliteration}
                </p>
              )}

              {d.recitation_notes && (
                <p className="text-sm text-gold mt-2 italic">
                  📿 {d.recitation_notes}
                </p>
              )}

              {d.reference && (
                <p className="text-sm text-olive-mid mt-2 font-mono">
                  Ref: {d.reference}
                </p>
              )}

              {d.occasion && (
                <p className="text-sm text-olive-mid mt-1">
                  📅 Occasion: {d.occasion}
                </p>
              )}

              {d.related_personality && (
                <p className="text-sm text-olive-mid mt-1">
                  🕋 {d.related_personality}
                </p>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
