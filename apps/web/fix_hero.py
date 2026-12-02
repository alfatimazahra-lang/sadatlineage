import re

filepath = 'src/pages/index.astro'
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

new_section = '''<section class="relative py-16 md:py-28 lg:py-36 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-4xl mx-auto space-y-4">
        <p class="font-arabic text-2xl md:text-3xl leading-relaxed text-gold whitespace-nowrap">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <p class="font-arabic text-3xl md:text-4xl leading-relaxed text-olive-dark whitespace-nowrap">
          الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ وَالصَّلَاةُ وَالسَّلَامُ عَلَىٰ سَيِّدِنَا
        </p>
        <p class="font-arabic text-4xl md:text-5xl leading-relaxed text-olive-primary whitespace-nowrap animate-pulse glow-text" dir="rtl">
          إِنَّمَا يُرِيدُ اللَّهُ لِيُذْهِبَ عَنكُمُ الرِّجْسَ أَهْلَ الْبَيْتِ وَيُطَهِّرَكُمْ تَطْهِيرًا
        </p>
        <p class="text-sm text-olive-mid">(سورة الأحزاب: 33)</p>
        <p class="text-sm text-olive-mid max-w-2xl mx-auto leading-relaxed italic">
          "Verily, Allah intends only to remove all impurity from you, O People of the House (Ahl al-Bayt), and to purify you with a thorough purification."
        </p>
        <div class="relative max-w-2xl mx-auto mb-12" id="search">
          <label for="hero-search" class="sr-only">Search family archive by name</label>
          <input type="search" id="hero-search" placeholder="Enter name, nickname, or relation..." class="w-full pl-12 pr-36 py-4.5 text-base md:text-lg bg-white border-2 border-olive-soft rounded-xl shadow-soft focus:border-gold-400 focus:ring-4 focus:ring-gold-100 focus:ring-offset-2 focus:ring-offset-white transition-all placeholder:text-olive-mid" aria-label="Search family archive" />
          <svg class="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-olive-mid pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <button class="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-gold text-white font-semibold rounded-lg hover:bg-gold-600 transition-colors focus:ring-2 focus:ring-gold-500 focus:ring-offset-2">Search</button>
          <button class="absolute right-36 top-1/2 -translate-y-1/2 text-sm text-olive-mid hover:text-olive-dark font-medium hidden sm:block">Reset</button>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-3 text-sm">
          <span class="text-olive-mid font-medium">Quick Explore:</span>
          <a href="#tasbeeh" class="inline-flex items-center gap-1.5 px-3 py-1.5 text-olive-dark bg-cream border border-olive-soft rounded-full hover:border-gold-300 hover:bg-gold-50 transition-colors"><span class="text-lg">📿</span> Tasbeeh Counter</a>
          <a href="#certificate" class="inline-flex items-center gap-1.5 px-3 py-1.5 text-olive-dark bg-cream border border-olive-soft rounded-full hover:border-gold-300 hover:bg-gold-50 transition-colors"><span class="text-lg">📜</span> Lineage Certificate</a>
          <a href="#guides" class="inline-flex items-center gap-1.5 px-3 py-1.5 text-olive-dark bg-cream border border-olive-soft rounded-full hover:border-gold-300 hover:bg-gold-50 transition-colors"><span class="text-lg">📖</span> What is Shajra Nasab?</a>
          <a href="#guides" class="inline-flex items-center gap-1.5 px-3 py-1.5 text-olive-dark bg-cream border border-olive-soft rounded-full hover:border-gold-300 hover:bg-gold-50 transition-colors"><span class="text-lg">📋</span> Shajra Shareef Guide</a>
          <a href="#guides" class="inline-flex items-center gap-1.5 px-3 py-1.5 text-olive-dark bg-cream border border-olive-soft rounded-full hover:border-gold-300 hover:bg-gold-50 transition-colors"><span class="text-lg">🏛️</span> Free Archive Guide</a>
          <a href="#guides" class="inline-flex items-center gap-1.5 px-3 py-1.5 text-olive-dark bg-cream border border-olive-soft rounded-full hover:border-gold-300 hover:bg-gold-50 transition-colors"><span class="text-lg">🌐</span> Best Genealogy Sites</a>
        </div>
      </div>
    </div>

    <style is:global>
      .glow-text {
        text-shadow: 0 0 10px rgba(200, 157, 84, 0.6), 0 0 20px rgba(200, 157, 84, 0.4), 0 0 30px rgba(200, 157, 84, 0.2);
        animation: glow-pulse 3s ease-in-out infinite;
      }
      @keyframes glow-pulse {
        0%, 100% { text-shadow: 0 0 10px rgba(200, 157, 84, 0.6), 0 0 20px rgba(200, 157, 84, 0.4), 0 0 30px rgba(200, 157, 84, 0.2); }
        50% { text-shadow: 0 0 20px rgba(200, 157, 84, 0.8), 0 0 30px rgba(200, 157, 84, 0.6), 0 0 40px rgba(200, 157, 84, 0.4); }
      }
      @media (max-width: 640px) {
        .whitespace-nowrap { white-space: normal; word-break: break-word; }
      }
    </style>
  </section>

  <section class="bg-white border-y border-olive-soft py-8">'''

pattern = re.compile(
    r'<section class="relative py-16 md:py-28 lg:py-36 overflow-hidden">.*?</section>\s*<section class="bg-white border-y border-olive-soft py-8">',
    re.DOTALL
)

with open('src/pages/index.astro', 'r', encoding='utf-8') as f:
    content = f.read()

new_content = pattern.sub(new_section, content)

with open('src/pages/index.astro', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Structure fixed")
