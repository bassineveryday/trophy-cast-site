import type { Metadata } from "next";

/**
 * Old flyers: the links still work, but search engines should skip them.
 * The pages are client components, so the noindex lives here.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function FlyerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
