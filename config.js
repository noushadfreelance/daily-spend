// Daily Spend - settings for the app on your phone.
// This file is public, so it holds no email, password or data. Sign-in settings are in Config.gs.
window.APP_CONFIG = {
  // Paste your Apps Script web app address here. It ends in /exec
  API_URL: 'https://script.google.com/macros/s/AKfycbzPfDW8-IQRsuyZo-vBzWOi6ZvEaedFIc1FCrMOwviN9E4EOdLXTPJTjT-nfso3gW5ajg/exec',

  APP_NAME: 'Daily Spend',   // also in manifest.json, which sets the name under the icon
  THEME_LIGHT: '#EEF3F1',
  THEME_DARK: '#0E1716',

  START_SCREEN: 'add',       // add, cal, fr, hist, type or dash
  SYNC_SECONDS: 20
};
