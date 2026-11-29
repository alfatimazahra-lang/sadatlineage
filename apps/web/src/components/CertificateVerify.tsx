import { useState } from 'react';

export default function CertificateVerify() {
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState<any>(null);
  const [verifying, setVerifying] = useState(false);

  const handleVerify = async (e: Event) => {
    e.preventDefault();
    if (!certId.trim()) return;
    setVerifying(true);
    try {
      const res = await fetch(`/.netlify/functions/certificate-verify?id=${encodeURIComponent(certId)}`);
      const data = await res.json();
      setResult(data);
    } catch { setResult({ valid: false, error: 'Verification failed' }); }
    finally { setVerifying(false); }
  };

  const handleGenerate = async (e: Event) => {
    e.preventDefault();
    alert('Certificate generation coming soon');
  };

  return (
    <div class="space-y-8">
      <section class="card p-6">
        <h3 class="font-serif text-xl font-semibold text-olive-dark mb-4">Verify Certificate</h3>
        <form onSubmit={handleVerify} class="flex flex-col sm:flex-row gap-3">
          <input type="text" value={certId} onChange={e => setCertId(e.target.value)} placeholder="Enter Certificate ID (e.g., SL-2024-001234)" class="input flex-1 font-mono" required />
          <button type="submit" disabled={verifying} class="btn-primary whitespace-nowrap">{verifying ? 'Verifying...' : 'Verify'}</button>
        </form>
        {result && (
          <div class="mt-6 p-4 rounded-xl {result.valid ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}">
            <div class="flex items-center gap-3">
              <span class="text-2xl">{result.valid ? '✅' : '❌'}</span>
              <div>
                <p class="font-semibold {result.valid ? 'text-green-700' : 'text-red-700'}">{result.valid ? 'Certificate Valid' : 'Certificate Invalid'}</p>
                <p class="text-sm {result.valid ? 'text-green-600' : 'text-red-600'}">{result.valid ? `Issued to: ${result.person_name} (${result.person_code})` : result.error || 'Not found in registry'}</p>
              </div>
            </div>
            {result.valid && result.issued_at && <p class="text-sm text-olive-mid mt-2">Issued: {new Date(result.issued_at).toLocaleDateString()}</p>}
          </div>
        )}
      </section>

      <section class="card p-6">
        <h3 class="font-serif text-xl font-semibold text-olive-dark mb-4">Generate New Certificate</h3>
        <form onSubmit={handleGenerate} class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-sm font-medium text-olive-mid mb-1">Person Code</label><input type="text" placeholder="NSP-001234" class="input font-mono" required /></div>
            <div><label class="block text-sm font-medium text-olive-mid mb-1">Certificate Type</label><select class="input"><option value="lineage">Lineage Certificate</option><option value="verification">Verification Certificate</option><option value="matrimony">Matrimony Clearance</option></select></div>
          </div>
          <button type="submit" class="btn-gold">Generate Certificate</button>
        </form>
      </section>
    </div>
  );
}
