window.PIPHOP_ROEUNG_SUPABASE = {
  url: 'https://wkewfmvhmraopcecbbze.supabase.co',
  publishableKey: 'sb_publishable_PyHTq_nzj3tFJAiMJQuQvg_JMFDh8lS'
};

if (window.supabase && window.PIPHOP_ROEUNG_SUPABASE) {
  const { url, publishableKey } = window.PIPHOP_ROEUNG_SUPABASE;
  window.dvSupabase = window.supabase.createClient(url, publishableKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
}
