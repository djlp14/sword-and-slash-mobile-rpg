// Writes public/firebase-config.js from FIREBASE_* environment variables (used by the GitHub Pages workflow).
// Values are written with JSON.stringify, so nothing in them can break out of the file.
import { writeFileSync } from 'node:fs';

const env = process.env;
const projectId = env.FIREBASE_PROJECT_ID || '';
const cfg = {
  apiKey: env.FIREBASE_API_KEY || '',
  authDomain: env.FIREBASE_AUTH_DOMAIN || (projectId && `${projectId}.firebaseapp.com`),
  projectId,
  storageBucket: env.FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: env.FIREBASE_MESSAGING_SENDER_ID || '',
  appId: env.FIREBASE_APP_ID || '',
};
const missing = ['apiKey', 'authDomain', 'projectId', 'appId'].filter(k => !cfg[k]);
if (missing.length) {
  console.error(`Missing Firebase settings: ${missing.join(', ')}. Set the matching FIREBASE_* repository variables.`);
  process.exit(1);
}
const url = new URL('../public/firebase-config.js', import.meta.url);
writeFileSync(url, `// Generated at build time from repository variables.\nwindow.BB_FIREBASE_CONFIG = ${JSON.stringify(cfg, null, 2)};\n`);
console.log(`Wrote firebase-config.js for project ${cfg.projectId} (authDomain ${cfg.authDomain}).`);
