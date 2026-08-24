/**
 * Early-access signup.
 *
 * The initial version deliberately stores nothing — remotely or locally. It only
 * validates the address in the browser so the page can ship without a backend.
 *
 * To connect a real provider later, replace the body of `subscribe()` with one of
 * the examples below. The rest of the UI already handles loading, success and error
 * states, so nothing else needs to change.
 *
 *   // Supabase
 *   const { error } = await supabase.from('early_access').insert({ email });
 *   if (error) throw new Error(error.message);
 *
 *   // Firebase (Firestore)
 *   await addDoc(collection(db, 'early_access'), { email, createdAt: serverTimestamp() });
 *
 *   // Resend / ConvertKit / Mailchimp — call your own serverless route so the
 *   // API key never reaches the browser (e.g. a Vercel function at /api/subscribe):
 *   const response = await fetch('/api/subscribe', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify({ email }),
 *   });
 *   if (!response.ok) throw new Error('Subscription failed');
 */

/** Pragmatic address check — catches typos without rejecting valid, unusual addresses. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export async function subscribe(email: string): Promise<void> {
  if (!isValidEmail(email)) {
    throw new Error('Please enter a valid email address.');
  }

  // No-op placeholder. Nothing is transmitted or persisted in this version.
  await new Promise((resolve) => setTimeout(resolve, 550));
}
