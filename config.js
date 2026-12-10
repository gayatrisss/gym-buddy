// Supabase project and Google client for sign-in. All three values are public by design
// (the publishable key and an OAuth client ID); row-level security in supabase/schema.sql
// keeps each person's data private. Leave url and key empty to run without accounts,
// with data stored on the device only.
window.GB_CONFIG = {
  url: '',
  key: '',
  googleClientId: ''
};
