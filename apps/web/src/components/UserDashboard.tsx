import { useState } from 'react';

export default function UserDashboard() {
  const [tab, setTab] = useState('profile');

  return (
    <div class="max-w-4xl mx-auto px-4 py-8">
      <header class="mb-8"><h1 class="font-serif text-3xl font-bold text-olive-dark">My Dashboard</h1><p class="text-olive-mid">Manage your lineage records, certificates, and matrimony profile.</p></header>
      <nav class="flex flex-wrap gap-2 mb-8 border-b border-border-color pb-4" role="tablist">
        {['profile', 'submissions', 'certificates', 'matrimony', 'settings'].map(t => <button role="tab" aria-selected={tab === t} onClick={() => setTab(t)} class={`px-4 py-2 rounded-lg text-sm font-medium transition ${tab === t ? 'bg-olive-primary text-white' : 'text-olive-dark hover:bg-olive-light'}`}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>)}
      </nav>
      <div role="tabpanel">
        {tab === 'profile' && <ProfileTab />}
        {tab === 'submissions' && <SubmissionsTab />}
        {tab === 'certificates' && <CertificatesTab />}
        {tab === 'matrimony' && <MatrimonyTab />}
        {tab === 'settings' && <SettingsTab />}
      </div>
    </div>
  );
}

function ProfileTab() { return <div class="card p-6"><h3 class="font-serif text-xl font-semibold text-olive-dark mb-4">Profile</h3><p class="text-olive-mid">Profile management coming soon.</p></div>; }
function SubmissionsTab() { return <div class="card p-6"><h3 class="font-serif text-xl font-semibold text-olive-dark mb-4">My Submissions</h3><p class="text-olive-mid">Submission history coming soon.</p></div>; }
function CertificatesTab() { return <div class="card p-6"><h3 class="font-serif text-xl font-semibold text-olive-dark mb-4">My Certificates</h3><p class="text-olive-mid">Certificate library coming soon.</p></div>; }
function MatrimonyTab() { return <div class="card p-6"><h3 class="font-serif text-xl font-semibold text-olive-dark mb-4">Matrimony Profile</h3><p class="text-olive-mid">Matrimony dashboard coming soon.</p></div>; }
function SettingsTab() { return <div class="card p-6"><h3 class="font-serif text-xl font-semibold text-olive-dark mb-4">Settings</h3><p class="text-olive-mid">Account settings coming soon.</p></div>; }
