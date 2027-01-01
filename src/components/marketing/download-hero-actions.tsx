"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import {
  PlugHeroCtaPrimary,
  PlugHeroCtaSecondary,
} from "@/components/marketing/plug-style-hero";
import { detectPhone, type PhonePlatform } from "@/lib/detect-phone";
import type { DownloadLinksConfig } from "@/lib/download-links";

const STORE_LABEL: Record<PhonePlatform, string> = {
  ios: "Download on the App Store",
  android: "Get it on Google Play",
};

const OTHER_LABEL: Record<PhonePlatform, string> = {
  ios: "I have an iPhone",
  android: "I have an Android phone",
};

/** On a phone, offers that phone's store first. Everyone else chooses a platform. */
export default function DownloadHeroActions({ links }: { links: DownloadLinksConfig }) {
  const [phone, setPhone] = useState<PhonePlatform | null>(null);

  useEffect(() => {
    setPhone(detectPhone(navigator.userAgent, navigator.maxTouchPoints));
  }, []);

  const href: Record<PhonePlatform, string | null> = {
    ios: links.appStore,
    android: links.googlePlay || null,
  };
  const storeHref = phone && href[phone];

  if (!phone || !storeHref) {
    return (
      <>
        <PlugHeroCtaPrimary href="#platforms">Choose your app</PlugHeroCtaPrimary>
        <PlugHeroCtaSecondary href="/pricing">View pricing</PlugHeroCtaSecondary>
      </>
    );
  }

  const other: PhonePlatform = phone === "ios" ? "android" : "ios";
  const otherHref = href[other];

  return (
    <>
      <a
        href={storeHref}
        className="inline-flex min-h-[56px] w-full max-w-sm items-center justify-center gap-2.5 rounded-full bg-emerald-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-500"
      >
        <Download className="h-5 w-5" aria-hidden />
        {STORE_LABEL[phone]}
      </a>
      {otherHref ? (
        <a
          href={otherHref}
          className="inline-flex min-h-[44px] w-full items-center justify-center text-sm font-medium text-gray-600 underline underline-offset-4 dark:text-gray-300"
        >
          {OTHER_LABEL[other]}
        </a>
      ) : null}
    </>
  );
}
