"use client";

import { useEffect, useState } from "react";
import { CTAButton } from "./CTAButton";
import { pageSrcTag, signUpHref } from "@/lib/appLinks";
import { siteContent } from "@/lib/content";

interface SignUpButtonProps {
  /** Which button this is (site-nav, site-hero ...). A ?src= tag on the page's own link wins. */
  src: string;
  className?: string;
}

/** Opens the app's Create Account form. */
export function SignUpButton({ src, className }: SignUpButtonProps) {
  const [tag, setTag] = useState(src);

  useEffect(() => {
    setTag(pageSrcTag(window.location.search) ?? src);
  }, [src]);

  return <CTAButton href={signUpHref(tag)} label={siteContent.signUp.primaryCta} variant="primary" className={className} />;
}
