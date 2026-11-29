import { useState } from 'react';

interface Draft { id: string; person_name: string; created_at: string; step: number; complete: boolean; }

const mockDrafts: Draft[] = [
  { id: 'DFT-001', person_name: 'Syed Ali Raza', created_at: '2024-01-15', step: 3, complete: false },
  { id: 'DFT-002', person_name: 'Syeda Fatima', created_at: '2024-02-10', step: 4, complete: true },
  { id: 'DFT-003', person_name: 'Syed Hassan', created_at: '2024-02-20', step: 1, complete: false },
];

export default function SubmitDrafts() {
  const [drafts] = useState<Draft[]>(mockDrafts);

  return (
    <div class="space-y-4">
      <h3 class="font-serif text-lg font-semibold text-olive-dark">Saved Drafts</h3>
      {drafts.length === 0 ? (
        <div class="card p-12 text-center"><span class="text-4xl mb-3 block">📝</span><p class="text-olive-mid">No saved drafts</p></div>
      ) : (
        <div class="card overflow-hidden">
          <table class="w-full"><thead class="bg-cream"><tr class="text-left text-sm text-olive-mid"><th class="p-4">Draft ID</th><th class="p-4">Person</th><th class="p-4">Created</th><th class="p-4">Progress</th><th class="p-4">Actions</th></tr></thead><tbody class="divide-y divide-border-color">
            {drafts.map(d => <tr key={d.id} class="hover:bg-cream/50"><td class="p-4 font-mono text-olive-mid">{d.id}</td><td class="p-4 font-medium text-olive-dark">{d.person_name}</td><td class="p-4 text-olive-mid">{d.created_at}</td><td class="p-4"><div class="w-32 h-2 bg-olive-light rounded-full overflow-hidden"><div class="h-full bg-olive-primary transition-all" style={{ width: `${(d.step / 4) * 100}%` }}></div></div><span class="text-xs text-olive-mid ml-2">Step {d.step}/4</span></td><td class="p-4"><button class="btn-primary text-sm">Continue</button></td></tr>)}
          </tbody></table>
        </div>
      )}
    </div>
  );
}
