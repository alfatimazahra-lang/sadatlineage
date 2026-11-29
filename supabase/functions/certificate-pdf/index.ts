import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const { certificate_id, person_code, template } = await req.json();
    if (!certificate_id) return new Response(JSON.stringify({ error: 'Missing certificate_id' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 });

    // TODO: Implement PDF generation with @react-pdf/renderer or puppeteer
    return new Response(JSON.stringify({ pdf_url: `https://api.example.com/certificates/${certificate_id}.pdf` }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (e) { return new Response(JSON.stringify({ error: 'PDF generation failed' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }); }
});
