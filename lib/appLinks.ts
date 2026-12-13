import { siteContent } from "@/lib/content";

/**
 * Link for a "Sign up" button that opens the app straight on its Create Account
 * form (`signup=1`) and says which button was tapped (`src`), so sign-ups can be
 * counted per button. The app ignores both until its side is live; the link then
 * simply opens the app's front door, same as before.
 *
 * `src`: short lowercase tag, letters, digits and dashes (site-hero, site-nav ...).
 */
export function signUpHref(src: string): string {
  const base = siteContent.hero.appHref.replace(/\/+$/, "");
  return `${base}/?signup=1&src=${encodeURIComponent(src)}`;
}
