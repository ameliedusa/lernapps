// Gemeinsamer Speicher für Profile und Ranking (Supabase).
// Der "anon"-Schlüssel ist öffentlich gedacht; Zugriff regeln die Policies der Tabelle "lernstand".
window.LERNEN_CONFIG = {
  supabaseUrl: 'https://tdtpbddebsaisqlrvxiw.supabase.co',
  supabaseKey: 'sb_publishable_rM9916I-TKja8iMMslWauw_1jrP6f-M',
  users: [
    { name: 'Amelie', color: '#ff375f' },
    { name: 'Lara', color: '#0a84ff' }
  ]
};
