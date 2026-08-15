import admin from "firebase-admin";

function initAdmin() {
  if (admin.apps.length) return;

  const projectId   = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey  = process.env.FIREBASE_PRIVATE_KEY;

  if (projectId && clientEmail && privateKey) {
    try {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId,
          clientEmail,
          // Vercel stores the key with literal \n – replace them with real newlines
          privateKey: privateKey.replace(/^\"|\"$/g, "").replace(/\\n/g, "\n"),
        }),
      });
    } catch (err) {
      console.error("FIREBASE ADMIN INITIALIZATION ERROR:", err);
    }
  } else {
    console.warn(
      "Firebase Admin: missing env vars (FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY). " +
      "Admin SDK is unavailable – this is expected during static build."
    );
  }
}

// ── Lazy getters ─────────────────────────────────────────────────────────────
// Services are resolved at request-time, not at module-load / build-time.
// This prevents build crashes when env vars are absent.

export function getAdminDb() {
  initAdmin();
  return admin.firestore();
}

export function getAdminAuth() {
  initAdmin();
  return admin.auth();
}

export function getAdminMessaging() {
  initAdmin();
  return admin.messaging();
}

// ── Legacy named exports (backward-compatible) ────────────────────────────────
// Keep these so existing imports keep working, but they are also lazy.
export const adminDb        = new Proxy({} as ReturnType<typeof admin.firestore>,  { get: (_, p) => (getAdminDb()  as any)[p] });
export const adminAuth      = new Proxy({} as ReturnType<typeof admin.auth>,       { get: (_, p) => (getAdminAuth() as any)[p] });
export const adminMessaging = new Proxy({} as ReturnType<typeof admin.messaging>,  { get: (_, p) => (getAdminMessaging() as any)[p] });

// ✅ TEMP FIX for old imports
export const db = adminDb;