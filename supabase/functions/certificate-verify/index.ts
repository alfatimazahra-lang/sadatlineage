import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get('id');
    if (!id) return new Response(JSON.stringify({ valid: false, error: 'Missing certificate ID' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 });

    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!);
    const { data, error } = await supabase.from('certificates').select('*').eq('certificate_id', id).single();
    if (error || !data) return new Response(JSON.stringify({ valid: false, error: 'Certificate not found' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 404 });

    return new Response(JSON.stringify({ valid: true, person_name: data.person_name, person_code: data.person_code, issued_at: data.issued_at, certificate_type: data.certificate_type }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (e) { return new Response(JSON.stringify({ valid: false, error: 'Verification failed' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }); }
});
