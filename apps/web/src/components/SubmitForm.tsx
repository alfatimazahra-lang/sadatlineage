import { useState } from 'react';
import { supabase } from '../lib/supabase';

const STEPS = [
  { key: 'person', title: 'Person', icon: '👤' },
  { key: 'relations', title: 'Relations', icon: '👨‍👩‍👧' },
  { key: 'documents', title: 'Documents', icon: '📎' },
  { key: 'review', title: 'Review', icon: '✅' },
];

export default function SubmitForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    full_name: '', full_name_ur: '', full_name_ar: '',
    gender: 'Male', life_status: 'Alive', birth_year: '',
    birth_date: '', birth_date_hijri: '', birth_place: '',
    lineage_en: '', lineage_ur: '', lineage_ar: '',
    father_name: '', father_id: '', mother_name: '', mother_id: '',
    spouse_name: '', spouse_id: '', documents: [] as File[],
    notes: '', submitted: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field: string, value: any) => {
    setFormData(d => ({ ...d, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    const d = formData;
    switch (step) {
      case 0:
        if (!d.full_name?.trim()) newErrors.full_name = 'Full name required';
        if (!d.full_name_ur?.trim()) newErrors.full_name_ur = 'Urdu name required';
        if (!d.birth_year) newErrors.birth_year = 'Birth year required';
        if (!d.birth_place?.trim()) newErrors.birth_place = 'Birth place required';
        break;
      case 1:
        if (!d.father_name?.trim()) newErrors.father_name = 'Father name required';
        if (!d.mother_name?.trim()) newErrors.mother_name = 'Mother name required';
        break;
      case 2:
        if (!d.documents?.length) newErrors.documents = 'At least one document required';
        break;
      case 3:
        if (!d.notes?.trim()) newErrors.notes = 'Please add notes';
        break;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    if (!validateStep()) return;
    setSubmitting(true);
    try {
      const { error } = await supabase.from('submissions').insert({
        ...formData,
        documents: formData.documents.map(f => f.name),
        submitted_at: new Date().toISOString(),
      });
      if (error) throw error;
      setFormData(d => ({ ...d, submitted: true }));
    } catch (err) {
      alert('Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (formData.submitted) {
    return (
      <div class="min-h-screen bg-cream flex items-center justify-center p-4">
        <div class="max-w-md mx-auto text-center card p-12">
          <div class="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
            <span class="text-4xl">✓</span>
          </div>
          <h2 class="text-2xl font-bold text-green-600 mb-3">Submission Successful!</h2>
          <p class="text-olive-mid mb-6">Your record has been submitted for verification.</p>
          <div class="text-sm text-olive-mid mb-6">
            <p>Reference ID: SUB-{Date.now().toString().slice(-6)}</p>
            <p>Status: Pending Review</p>
          </div>
          <button onClick={() => window.location.reload()} class="btn-primary">Submit Another</button>
        </div>
      </div>
    );
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div class="min-h-screen bg-cream">
      <div class="bg-white border-b border-border-color sticky top-0 z-50">
        <div class="max-w-3xl mx-auto px-4 py-4">
          <div class="flex items-center justify-between mb-3">
            <div class="flex-1 h-2 bg-olive-light rounded-full overflow-hidden">
              <div class="h-full bg-olive-primary transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
            <span class="text-sm text-olive-mid ml-4">{Math.round(progress)}%</span>
          </div>
          <div class="flex justify-between">
            {STEPS.map((s, i) => (
              <div key={s.key} class={`flex flex-col items-center ${i === step ? 'text-olive-primary' : 'text-olive-mid'}`}>
                <div class={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-medium transition-colors ${
                  i < step ? 'bg-olive-primary text-white' :
                  i === step ? 'bg-olive-light text-olive-primary' :
                  'bg-cream text-olive-mid'
                }`}>
                  {i < step ? '✓' : s.icon}
                </div>
                <span class="text-xs mt-1 text-center">{s.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} class="max-w-3xl mx-auto px-4 py-8">
        {step === 0 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-olive-dark mb-4">Person Details</legend>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div><label class="block text-sm font-medium text-olive-dark mb-1 required">Full Name (English) *</label>
                <input type="text" value={formData.full_name} onChange={e => updateField('full_name', e.target.value)} placeholder="Syed Ali Raza" class="input" required />
                {errors.full_name && <p class="text-sm text-red-600 mt-1">{errors.full_name}</p>}
              </div>
              <div><label class="block text-sm font-medium text-olive-dark mb-1 required">Full Name (Urdu) *</label>
                <input type="text" value={formData.full_name_ur} onChange={e => updateField('full_name_ur', e.target.value)} placeholder="سید علی رضا" class="input font-urdu" required />
                {errors.full_name_ur && <p class="text-sm text-red-600 mt-1">{errors.full_name_ur}</p>}
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div><label class="block text-sm font-medium text-olive-dark mb-1">Full Name (Arabic)</label>
                <input type="text" value={formData.full_name_ar} onChange={e => updateField('full_name_ar', e.target.value)} placeholder="سيد علي رضا" class="input font-arabic" />
              </div>
              <div><label class="block text-sm font-medium text-olive-dark mb-1 required">Gender *</label>
                <select value={formData.gender} onChange={e => updateField('gender', e.target.value)} class="input">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div><label class="block text-sm font-medium text-olive-dark mb-1 required">Life Status *</label>
                <select value={formData.life_status} onChange={e => updateField('life_status', e.target.value)} class="input">
                  <option value="Alive">Alive</option>
                  <option value="Deceased">Deceased</option>
                  <option value="Martyr">Martyr</option>
                </select>
              </div>
              <div><label class="block text-sm font-medium text-olive-dark mb-1 required">Birth Year *</label>
                <input type="number" value={formData.birth_year} onChange={e => updateField('birth_year', e.target.value)} placeholder="1990" class="input" min="1000" max={new Date().getFullYear()} />
                {errors.birth_year && <p class="text-sm text-red-600 mt-1">{errors.birth_year}</p>}
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div><label class="block text-sm font-medium text-olive-dark mb-1">Birth Date (Gregorian)</label>
                <input type="date" value={formData.birth_date} onChange={e => updateField('birth_date', e.target.value)} class="input" />
              </div>
              <div><label class="block text-sm font-medium text-olive-dark mb-1">Birth Date (Hijri)</label>
                <input type="text" value={formData.birth_date_hijri} onChange={e => updateField('birth_date_hijri', e.target.value)} placeholder="1 Ramadan 1410" class="input" />
              </div>
            </div>
            <div><label class="block text-sm font-medium text-olive-dark mb-1 required">Birth Place *</label>
              <input type="text" value={formData.birth_place} onChange={e => updateField('birth_place', e.target.value)} placeholder="Nanauta, Saharanpur, UP" class="input" required />
              {errors.birth_place && <p class="text-sm text-red-600 mt-1">{errors.birth_place}</p>}
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div><label class="block text-sm font-medium text-olive-dark mb-1">Lineage (English)</label>
                <textarea value={formData.lineage_en} onChange={e => updateField('lineage_en', e.target.value)} rows={3} placeholder="Son of Syed Ahmed, grandson of Syed Mahmood..." class="input" /></div>
              <div><label class="block text-sm font-medium text-olive-dark mb-1">Lineage (Urdu)</label>
                <textarea value={formData.lineage_ur} onChange={e => updateField('lineage_ur', e.target.value)} rows={3} placeholder="سید احمد کے بیٹے، سید محمود کے پوتے..." class="input font-urdu" /></div>
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-olive-dark mb-4">Relations</legend>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div><label class="block text-sm font-medium text-olive-dark mb-1 required">Father Name *</label>
                <input type="text" value={formData.father_name} onChange={e => updateField('father_name', e.target.value)} placeholder="Syed Ahmed" class="input" required />
                {errors.father_name && <p class="text-sm text-red-600 mt-1">{errors.father_name}</p>}
              </div>
              <div><label class="block text-sm font-medium text-olive-dark mb-1">Father Person Code</label>
                <input type="text" value={formData.father_id} onChange={e => updateField('father_id', e.target.value)} placeholder="NSP-000123" class="input" /></div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div><label class="block text-sm font-medium text-olive-dark mb-1 required">Mother Name *</label>
                <input type="text" value={formData.mother_name} onChange={e => updateField('mother_name', e.target.value)} placeholder="Syeda Fatima" class="input" required />
                {errors.mother_name && <p class="text-sm text-red-600 mt-1">{errors.mother_name}</p>}
              </div>
              <div><label class="block text-sm font-medium text-olive-dark mb-1">Mother Person Code</label>
                <input type="text" value={formData.mother_id} onChange={e => updateField('mother_id', e.target.value)} placeholder="NSP-000456" class="input" /></div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div><label class="block text-sm font-medium text-olive-dark mb-1">Spouse Name</label>
                <input type="text" value={formData.spouse_name} onChange={e => updateField('spouse_name', e.target.value)} placeholder="Syeda Aisha" class="input" /></div>
              <div><label class="block text-sm font-medium text-olive-dark mb-1">Spouse Person Code</label>
                <input type="text" value={formData.spouse_id} onChange={e => updateField('spouse_id', e.target.value)} placeholder="NSP-000789" class="input" /></div>
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-olive-dark mb-4">Supporting Documents</legend>
            <div class="p-6 border-2 border-dashed border-olive-light rounded-xl text-center hover:border-gold transition-colors">
              <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onChange={e => {
                const files = Array.from(e.target.files || []);
                setFormData(d => ({ ...d, documents: [...(d.documents || []), ...files] }));
              }} class="hidden" id="file-upload" />
              <label htmlFor="file-upload" class="cursor-pointer">
                <span class="text-4xl mb-3 block">📎</span>
                <p class="text-olive-dark font-medium">Click or drag documents here</p>
                <p class="text-sm text-olive-mid">PDF, JPG, PNG, DOC (Max 10MB each)</p>
              </label>
            </div>
            {formData.documents?.length > 0 && (
              <div class="space-y-3">
                <h4 class="font-medium text-olive-dark">Uploaded Documents ({formData.documents.length})</h4>
                {formData.documents.map((file: File, i: number) => (
                  <div key={i} class="flex items-center justify-between p-4 bg-white rounded-xl border border-border-color">
                    <div class="flex items-center gap-3">
                      <span class="text-2xl">📄</span>
                      <div><p class="font-medium text-olive-dark">{file.name}</p>
                        <p class="text-sm text-olive-mid">{(file.size / 1024).toFixed(1)} KB</p></div>
                    </div>
                    <select class="input w-48">
                      <option value="">Select Type</option>
                      <option value="birth_certificate">Birth Certificate</option>
                      <option value="death_certificate">Death Certificate</option>
                      <option value="marriage_certificate">Marriage Certificate</option>
                      <option value="family_tree">Family Tree Document</option>
                      <option value="other">Other</option>
                    </select>
                    <button type="button" onClick={() => setFormData(d => ({ ...d, documents: d.documents.filter((_, idx) => idx !== i) }))} class="text-red-500 hover:text-red-700">Remove</button>
                  </div>
                ))}
              </div>
            )}
          </fieldset>
        )}

        {step === 3 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-olive-dark mb-4">Review & Submit</legend>
            <div class="card p-6"><h3 class="font-semibold text-olive-dark mb-4">Person Details</h3>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <dt class="text-olive-mid">Name</dt><dd class="font-medium">{formData.full_name}</dd>
                <dt class="text-olive-mid">Urdu Name</dt><dd class="font-medium font-urdu">{formData.full_name_ur}</dd>
                <dt class="text-olive-mid">Gender</dt><dd>{formData.gender}</dd>
                <dt class="text-olive-mid">Life Status</dt><dd>{formData.life_status}</dd>
                <dt class="text-olive-mid">Birth Year</dt><dd>{formData.birth_year}</dd>
                <dt class="text-olive-mid">Birth Place</dt><dd>{formData.birth_place}</dd>
              </dl>
            </div>
            <div class="card p-6"><h3 class="font-semibold text-olive-dark mb-4">Relations</h3>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <dt class="text-olive-mid">Father</dt><dd class="font-medium">{formData.father_name}</dd>
                <dt class="text-olive-mid">Mother</dt><dd class="font-medium">{formData.mother_name}</dd>
                <dt class="text-olive-mid">Spouse</dt><dd class="font-medium">{formData.spouse_name || 'Not provided'}</dd>
              </dl>
            </div>
            <div class="card p-6"><h3 class="font-semibold text-olive-dark mb-4">Documents ({formData.documents?.length || 0})</h3>
              {formData.documents?.map((f: File, i: number) => <p key={i} class="text-sm text-olive-mid flex items-center gap-2">📄 {f.name}</p>)}
            </div>
            <div><label class="block text-sm font-medium text-olive-dark mb-1 required">Additional Notes *</label>
              <textarea value={formData.notes} onChange={e => updateField('notes', e.target.value)} rows={4} placeholder="Any additional information, sources, or comments..." class="input" required />
              {errors.notes && <p class="text-sm text-red-600 mt-1">{errors.notes}</p>}
            </div>
            <div class="flex items-center gap-3 p-4 bg-gold-light border border-gold-200 rounded-xl">
              <span class="text-xl">⚠️</span>
              <div><p class="font-medium text-gold-700">Important</p>
                <p class="text-sm text-gold-600">By submitting, you confirm the information is accurate. Submissions are reviewed by administrators.</p></div>
            </div>
          </fieldset>
        )}

        <div class="flex justify-between mt-8 pt-6 border-t border-border-color">
          <button type="button" onClick={() => setStep(s => Math.max(s - 1, 0))} disabled={step === 0} class="btn-outline">← Previous</button>
          <div class="flex gap-3 ml-auto">
            {step < STEPS.length - 1 ? (
              <button type="button" onClick={() => { if (validateStep()) setStep(s => Math.min(s + 1, STEPS.length - 1)); }} class="btn-primary">Next →</button>
            ) : (
              <button type="submit" disabled={submitting} class="btn-primary">{submitting ? 'Submitting...' : 'Submit for Review'}</button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

const inputStyle = "w-full px-4 py-3 border border-border-color rounded-lg text-olive-dark placeholder-olive-mid focus:outline-none focus:ring-2 focus:ring-olive-light focus:border-olive-primary transition";
const btnPrimary = "inline-flex items-center justify-center px-6 py-3 bg-olive-primary text-white font-semibold rounded-xl hover:bg-olive-dark transition-colors";
const btnOutline = "inline-flex items-center justify-center px-6 py-3 border-2 border-olive-primary text-olive-primary font-semibold rounded-xl hover:bg-olive-light transition-colors";
const requiredStyle = "required::after { content: ' *'; color: #C89D54; }";
