import { useState } from 'react';

export default function MatrimonyCreate() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ full_name: '', gender: 'Male', age: '', city: '', country: '', education: '', profession: '', height: '', marital_status: 'Never Married', wali_name: '', wali_phone: '', wali_relation: '', bio: '', photos: [] as File[] });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const STEPS = ['Basic Info', 'Family & Wali', 'Preferences', 'Photos', 'Review'];

  const validate = () => {
    const e: Record<string, string> = {};
    if (step === 0) { if (!data.full_name) e.full_name = 'Required'; if (!data.age) e.age = 'Required'; if (!data.city) e.city = 'Required'; }
    if (step === 1 && data.gender === 'Female') { if (!data.wali_name) e.wali_name = 'Wali name required'; if (!data.wali_phone) e.wali_phone = 'Wali phone required'; }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep(s => Math.min(s + 1, STEPS.length - 1)); };
  const prev = () => setStep(s => Math.max(s - 1, 0));

  if (step === STEPS.length - 1) {
    return <div class="card p-6 text-center"><h3 class="font-serif text-xl font-semibold text-olive-dark mb-4">Review Your Profile</h3><pre class="text-left text-sm text-olive-mid bg-cream p-4 rounded">{JSON.stringify(data, null, 2)}</pre><div class="flex gap-3 justify-center mt-6"><button onClick={prev} class="btn-outline">← Back</button><button class="btn-primary">Submit for Approval</button></div></div>;
  }

  return (
    <div class="min-h-screen bg-cream">
      <div class="bg-white border-b border-border-color sticky top-0 z-50"><div class="max-w-2xl mx-auto px-4 py-4"><div class="flex items-center justify-between mb-3"><div class="flex-1 h-2 bg-olive-light rounded-full overflow-hidden"><div class="h-full bg-olive-primary transition-all duration-300" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}></div></div></div><div class="flex justify-between">{STEPS.map((s, i) => <div key={s} class={`flex flex-col items-center ${i === step ? 'text-olive-primary' : 'text-olive-mid'}`}><div class={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${i < step ? 'bg-olive-primary text-white' : i === step ? 'bg-olive-light text-olive-primary' : 'bg-cream text-olive-mid'}`}>{i < step ? '✓' : i + 1}</div><span class="text-xs mt-1 text-center">{s}</span></div>)}</div></div></div>
      <form class="max-w-2xl mx-auto px-4 py-8">
        {step === 0 && <fieldset class="space-y-6"><legend class="text-xl font-semibold text-olive-dark mb-4">Basic Information</legend>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6"><div><label class="block text-sm font-medium text-olive-mid mb-1">Full Name *</label><input value={data.full_name} onChange={e => setData(d => ({ ...d, full_name: e.target.value }))} class="input" placeholder="Syed Ali Raza" required /><span class="text-red-500 text-sm">{errors.full_name}</span></div><div><label class="block text-sm font-medium text-olive-mid mb-1">Gender *</label><select value={data.gender} onChange={e => setData(d => ({ ...d, gender: e.target.value }))} class="input"><option value="Male">Male</option><option value="Female">Female</option></select></div></div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6"><div><label class="block text-sm font-medium text-olive-mid mb-1">Age *</label><input type="number" value={data.age} onChange={e => setData(d => ({ ...d, age: e.target.value }))} class="input" placeholder="28" required /><span class="text-red-500 text-sm">{errors.age}</span></div><div><label class="block text-sm font-medium text-olive-mid mb-1">Height (cm)</label><input type="number" value={data.height} onChange={e => setData(d => ({ ...d, height: e.target.value }))} class="input" placeholder="175" /></div><div><label class="block text-sm font-medium text-olive-mid mb-1">Marital Status</label><select value={data.marital_status} onChange={e => setData(d => ({ ...d, marital_status: e.target.value }))} class="input"><option value="Never Married">Never Married</option><option value="Divorced">Divorced</option><option value="Widowed">Widowed</option></select></div></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6"><div><label class="block text-sm font-medium text-olive-mid mb-1">City *</label><input value={data.city} onChange={e => setData(d => ({ ...d, city: e.target.value }))} class="input" placeholder="Lucknow" required /><span class="text-red-500 text-sm">{errors.city}</span></div><div><label class="block text-sm font-medium text-olive-mid mb-1">Country</label><input value={data.country} onChange={e => setData(d => ({ ...d, country: e.target.value }))} class="input" placeholder="India" /></div></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6"><div><label class="block text-sm font-medium text-olive-mid mb-1">Education</label><input value={data.education} onChange={e => setData(d => ({ ...d, education: e.target.value }))} class="input" placeholder="MBA" /></div><div><label class="block text-sm font-medium text-olive-mid mb-1">Profession</label><input value={data.profession} onChange={e => setData(d => ({ ...d, profession: e.target.value }))} class="input" placeholder="Software Engineer" /></div></div>
        </fieldset>}
        {step === 1 && <fieldset class="space-y-6"><legend class="text-xl font-semibold text-olive-dark mb-4">Family & Wali</legend>
          <p class="text-sm text-olive-mid">Wali (guardian) verification is required for female profiles.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6"><div><label class="block text-sm font-medium text-olive-mid mb-1">Wali Name</label><input value={data.wali_name} onChange={e => setData(d => ({ ...d, wali_name: e.target.value }))} class="input" placeholder="Syed Ahmed" /><span class="text-red-500 text-sm">{errors.wali_name}</span></div><div><label class="block text-sm font-medium text-olive-mid mb-1">Wali Phone</label><input type="tel" value={data.wali_phone} onChange={e => setData(d => ({ ...d, wali_phone: e.target.value }))} class="input" placeholder="+91 98765 43210" /><span class="text-red-500 text-sm">{errors.wali_phone}</span></div></div>
          <div><label class="block text-sm font-medium text-olive-mid mb-1">Wali Relation</label><select value={data.wali_relation} onChange={e => setData(d => ({ ...d, wali_relation: e.target.value }))} class="input"><option value="">Select Relation</option><option value="Father">Father</option><option value="Brother">Brother</option><option value="Uncle">Uncle</option><option value="Other">Other</option></select></div>
        </fieldset>}
        {step === 2 && <fieldset class="space-y-6"><legend class="text-xl font-semibold text-olive-dark mb-4">Partner Preferences</legend>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6"><div><label class="block text-sm font-medium text-olive-mid mb-1">Preferred Age Range</label><div class="flex gap-3"><input type="number" placeholder="Min" class="input w-1/2" /><input type="number" placeholder="Max" class="input w-1/2" /></div></div><div><label class="block text-sm font-medium text-olive-mid mb-1">Preferred City</label><input placeholder="Any" class="input" /></div></div>
          <div><label class="block text-sm font-medium text-olive-mid mb-1">Additional Preferences</label><textarea rows={3} class="input" placeholder="Religious observance, family background, etc." /></div>
        </fieldset>}
        {step === 3 && <fieldset class="space-y-6"><legend class="text-xl font-semibold text-olive-dark mb-4">Photos</legend>
          <div class="p-6 border-2 border-dashed border-olive-light rounded-xl text-center"><input type="file" multiple accept="image/*" class="hidden" id="photos" onChange={e => setData(d => ({ ...d, photos: [...d.photos, ...Array.from(e.target.files)] }))} /><label htmlFor="photos" class="cursor-pointer"><span class="text-4xl mb-3 block">📷</span><p class="text-olive-dark font-medium">Upload 2-4 photos</p><p class="text-sm text-olive-mid">JPG, PNG (Max 5MB each)</p></label></div>
          {data.photos.length && <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">{data.photos.map((f, i) => <div key={i} class="relative aspect-square rounded-xl overflow-hidden border border-border-color"><img src={URL.createObjectURL(f)} alt="" class="w-full h-full object-cover" /><button type="button" onClick={() => setData(d => ({ ...d, photos: d.photos.filter((_, idx) => idx !== i) }))} class="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full text-xs">×</button></div>)}</div>}
        </fieldset>}
        <div class="flex justify-between mt-8 pt-6 border-t border-border-color"><button type="button" onClick={prev} disabled={step === 0} class="btn-outline">← Previous</button><div class="flex gap-3 ml-auto">{step < STEPS.length - 1 ? <button type="button" onClick={next} class="btn-primary">Next →</button> : <button type="submit" class="btn-primary">Submit for Approval</button>}</div></div>
      </form>
    </div>
  );
}
