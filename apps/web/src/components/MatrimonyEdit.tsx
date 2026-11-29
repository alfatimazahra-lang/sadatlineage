import { useState } from 'react';

export default function MatrimonyEdit() {
  const [profile, setProfile] = useState({ full_name: 'Syed Ali Raza', gender: 'Male', age: '28', city: 'Lucknow', country: 'India', education: 'MBA', profession: 'Software Engineer', height: '175', marital_status: 'Never Married', bio: 'Looking for a pious partner...', wali_name: '', wali_phone: '', wali_relation: '' });
  const [saving, setSaving] = useState(false);

  return (
    <div class="max-w-2xl mx-auto px-4 py-8">
      <h2 class="font-serif text-2xl font-bold text-olive-dark mb-6">Edit Profile</h2>
      <form class="card p-6 space-y-6" onSubmit={async e => { e.preventDefault(); setSaving(true); await new Promise(r => setTimeout(r, 1000)); setSaving(false); alert('Profile updated'); }}>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div><label class="block text-sm font-medium text-olive-mid mb-1">Full Name</label><input value={profile.full_name} onChange={e => setProfile(p => ({ ...p, full_name: e.target.value }))} class="input" /></div>
          <div><label class="block text-sm font-medium text-olive-mid mb-1">Gender</label><select value={profile.gender} onChange={e => setProfile(p => ({ ...p, gender: e.target.value }))} class="input"><option value="Male">Male</option><option value="Female">Female</option></select></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div><label class="block text-sm font-medium text-olive-mid mb-1">Age</label><input type="number" value={profile.age} onChange={e => setProfile(p => ({ ...p, age: e.target.value }))} class="input" /></div>
          <div><label class="block text-sm font-medium text-olive-mid mb-1">Height (cm)</label><input type="number" value={profile.height} onChange={e => setProfile(p => ({ ...p, height: e.target.value }))} class="input" /></div>
          <div><label class="block text-sm font-medium text-olive-mid mb-1">Marital Status</label><select value={profile.marital_status} onChange={e => setProfile(p => ({ ...p, marital_status: e.target.value }))} class="input"><option value="Never Married">Never Married</option><option value="Divorced">Divorced</option><option value="Widowed">Widowed</option></select></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div><label class="block text-sm font-medium text-olive-mid mb-1">City</label><input value={profile.city} onChange={e => setProfile(p => ({ ...p, city: e.target.value }))} class="input" /></div>
          <div><label class="block text-sm font-medium text-olive-mid mb-1">Country</label><input value={profile.country} onChange={e => setProfile(p => ({ ...p, country: e.target.value }))} class="input" /></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div><label class="block text-sm font-medium text-olive-mid mb-1">Education</label><input value={profile.education} onChange={e => setProfile(p => ({ ...p, education: e.target.value }))} class="input" /></div>
          <div><label class="block text-sm font-medium text-olive-mid mb-1">Profession</label><input value={profile.profession} onChange={e => setProfile(p => ({ ...p, profession: e.target.value }))} class="input" /></div>
        </div>
        <div><label class="block text-sm font-medium text-olive-mid mb-1">Bio</label><textarea value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} rows={4} class="input" placeholder="Tell us about yourself..." /></div>
        <div class="flex gap-3 pt-4 border-t border-border-color"><button type="submit" disabled={saving} class="btn-primary flex-1">{saving ? 'Saving...' : 'Save Changes'}</button><button type="button" class="btn-outline flex-1">Cancel</button></div>
      </form>
    </div>
  );
}
