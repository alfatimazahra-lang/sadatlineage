import { useState } from 'react';

export default function AuthForm() {
  const [mode, setMode] = useState<'signin' | 'register' | 'forgot'>('signin');
  const [form, setForm] = useState({ email: '', password: '', name: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setError('');
    try {
      if (mode === 'signin') {
        // await supabase.auth.signInWithPassword({ email: form.email, password: form.password });
      } else if (mode === 'register') {
        if (form.password !== form.confirmPassword) throw new Error('Passwords do not match');
        // await supabase.auth.signUp({ email: form.email, password: form.password, options: { data: { full_name: form.name } } });
      } else {
        // await supabase.auth.resetPasswordForEmail(form.email);
      }
      alert(mode === 'forgot' ? 'Reset link sent!' : 'Success!');
    } catch (err: any) { setError(err.message); }
  };

  return (
    <div class="space-y-6">
      <div class="flex gap-2" role="tablist">
        {['signin', 'register', 'forgot'].map(m => <button role="tab" aria-selected={mode === m} onClick={() => setMode(m)} class={`flex-1 py-2 rounded-lg text-sm font-medium transition ${mode === m ? 'bg-olive-primary text-white' : 'text-olive-dark hover:bg-olive-light'}`}>{m.charAt(0).toUpperCase() + m.slice(1)}</button>)}
      </div>
      <form onSubmit={handleSubmit} class="space-y-4">
        {mode !== 'forgot' && <div><label class="block text-sm font-medium text-olive-mid mb-1">Email *</label><input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} class="input" required /></div>}
        {mode === 'register' && <div><label class="block text-sm font-medium text-olive-mid mb-1">Full Name *</label><input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} class="input" required /></div>}
        <div><label class="block text-sm font-medium text-olive-mid mb-1">Password *</label><input type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} class="input" required /></div>
        {mode === 'register' && <div><label class="block text-sm font-medium text-olive-mid mb-1">Confirm Password *</label><input type="password" value={form.confirmPassword} onChange={e => setForm(f => ({ ...f, confirmPassword: e.target.value }))} class="input" required /></div>}
        {error && <p class="text-red-600 text-sm">{error}</p>}
        <button type="submit" class="btn-primary w-full">{mode === 'signin' ? 'Sign In' : mode === 'register' ? 'Create Account' : 'Send Reset Link'}</button>
      </form>
      {mode === 'signin' && <p class="text-center text-sm text-olive-mid"><a href="#" onClick={e => { e.preventDefault(); setMode('forgot'); }} class="text-gold hover:underline">Forgot password?</a></p>}
    </div>
  );
}
