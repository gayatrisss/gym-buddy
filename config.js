// Supabase project and Google client for sign-in. All three values are public by design
// (the publishable key and an OAuth client ID); row-level security in supabase/schema.sql
// keeps each person's data private. Leave url and key empty to run without accounts,
// with data stored on the device only.
// host: sign-in only runs on these addresses. Vercel previews and local copies run in phone-only mode.
window.GB_CONFIG = {
  host: ['gym-buddy.dev', 'www.gym-buddy.dev', 'gym-buddy-liard.vercel.app'],
  url: 'https://fnufhzkbripqahljfcwz.supabase.co',
  key: 'sb_publishable_GY3sWv-P8wYEZrH5Yt_FiA__Vgs-Vrz',
  googleClientId: '571786808988-jkcvsiv8smj1jc33neu7b1vt6j1saja6.apps.googleusercontent.com'
};
