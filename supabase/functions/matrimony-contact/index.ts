import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return new Response(JSON.stringify({ error: 'Method not allowed' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 405 });
  try {
    const { profile_id, contact_name, contact_email, message } = await req.json();
    if (!profile_id || !contact_name || !contact_email || !message) return new Response(JSON.stringify({ error: 'Missing fields' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 });

    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { error } = await supabase.from('matrimony_contacts').insert({ profile_id, contact_name, contact_email, message, created_at: new Date().toISOString() });
    if (error) throw error;

    return new Response(JSON.stringify({ success: true }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (e) { return new Response(JSON.stringify({ error: 'Failed to send contact' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }); }
});
