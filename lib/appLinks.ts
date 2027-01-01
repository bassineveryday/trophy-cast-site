// Where "Sign up" goes: the app's own Create Account form.
// The app reads both parts (lib/signupArrival.ts in the app repo): signup=1 opens
// the form, and src says which button or post sent the angler, for counting only.
export const APP_URL = "https://trophy-cast-mvp-v2.vercel.app";

/** The app only keeps tags of 1 to 24 lowercase letters, numbers and dashes. */
const SRC_TAG = /^[a-z0-9][a-z0-9-]{0,23}$/;

export function signUpHref(src: string): string {
  return `${APP_URL}/?signup=1&src=${src}`;
}

/** The ?src= tag on this page's address (a post or flyer), or null. */
export function pageSrcTag(search: string): string | null {
  const raw = (new URLSearchParams(search).get("src") ?? "").trim().toLowerCase().replace(/_/g, "-");
  return SRC_TAG.test(raw) ? raw : null;
}
