// Bladebound cloud layer: Firebase Auth (Google, Apple) + Firestore saves.
// Built into public/cloud.js with `npm run build`. The game talks to it only through window.BB_CLOUD
// and the "bb-auth" event, so the game still runs (guest mode) if this file or the config is missing.
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, OAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult,
  onAuthStateChanged, signOut, browserLocalPersistence, setPersistence } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

const cfg = window.BB_FIREBASE_CONFIG;
const configured = !!(cfg && cfg.apiKey && !String(cfg.apiKey).startsWith('PASTE'));

function provider(kind) {
  if (kind === 'google') { const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); return p; }
  if (kind === 'apple') { const p = new OAuthProvider('apple.com'); p.addScope('email'); p.addScope('name'); return p; }
  throw new Error('unknown provider');
}
const provName = id => ({ 'google.com': 'Google', 'apple.com': 'Apple' })[id] || 'account';
const toUser = u => u && ({ uid: u.uid, name: u.displayName || '', email: u.email || (u.providerData[0] && u.providerData[0].email) || '',
  prov: provName(u.providerData[0] && u.providerData[0].providerId) });
const emit = u => window.dispatchEvent(new CustomEvent('bb-auth', { detail: toUser(u) }));

if (!configured) {
  window.BB_CLOUD = { configured: false };
  window.dispatchEvent(new CustomEvent('bb-cloud-ready'));
} else {
  const app = initializeApp(cfg), auth = getAuth(app), db = getFirestore(app);
  setPersistence(auth, browserLocalPersistence).catch(() => {});
  getRedirectResult(auth).catch(e => window.dispatchEvent(new CustomEvent('bb-auth-error', { detail: e.code || String(e) })));
  onAuthStateChanged(auth, emit);
  window.BB_CLOUD = {
    configured: true,
    async signIn(kind) {
      try { await signInWithPopup(auth, provider(kind)); }
      catch (e) {
        // Popups can be blocked (some in-app browsers / iOS home-screen apps): fall back to a full-page redirect.
        if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment', 'auth/cancelled-popup-request'].includes(e.code))
          return signInWithRedirect(auth, provider(kind));
        throw e;
      }
    },
    signOut: () => signOut(auth),
    async load(uid) { const s = await getDoc(doc(db, 'saves', uid)); return s.exists() ? s.data() : null; },
    save: (uid, data) => setDoc(doc(db, 'saves', uid), { ...data, updatedAt: serverTimestamp() }),
  };
  window.dispatchEvent(new CustomEvent('bb-cloud-ready'));
}
