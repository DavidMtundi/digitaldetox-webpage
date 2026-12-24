import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/marketing/page-hero";
import SectionShell from "@/components/marketing/section-shell";
import { LEGAL_CONTACT_EMAIL } from "@/data/privacy-policy";

export const metadata: Metadata = {
  title: "Delete your Pauseward account",
  description:
    "How to delete your Pauseward account and data, what is removed, and what is kept.",
};

const heading = "font-display text-2xl text-gray-900 dark:text-gray-50";
const list = "mt-4 space-y-2 pl-5 text-gray-700 dark:text-gray-300";
const link = "text-emerald-700 hover:underline dark:text-emerald-400";

export default function DeleteAccountPage() {
  const mail = `mailto:${LEGAL_CONTACT_EMAIL}?subject=${encodeURIComponent("Delete my Pauseward account")}`;

  return (
    <div className="marketing-page">
      <PageHero
        eyebrow="Your data"
        title="Delete your Pauseward account"
        subtitle="For Pauseward: Digital Detox on Android and iPhone, by david-diginowsolutions."
        size="compact"
      />

      <SectionShell tone="default">
        <div className="space-y-8">
          <div className="glass-card !p-8">
            <h2 className={heading}>In the app</h2>
            <ol className={`${list} list-decimal`}>
              <li>Open Pauseward and sign in.</li>
              <li>Open Settings, then Profile.</li>
              <li>Tap Delete account, then confirm.</li>
            </ol>
            <p className="mt-4 text-gray-700 dark:text-gray-300">
              This can&apos;t be undone.
            </p>
          </div>

          <div className="glass-card !p-8">
            <h2 className={heading}>Without the app</h2>
            <p className="mt-4 text-gray-700 dark:text-gray-300">
              Email{" "}
              <a href={mail} className={link}>
                {LEGAL_CONTACT_EMAIL}
              </a>{" "}
              from the address on your account and ask us to delete it. We may
              check that the account is yours first.
            </p>
          </div>

          <div className="glass-card !p-8">
            <h2 className={heading}>What is deleted</h2>
            <ul className={`${list} list-disc`}>
              <li>Your email address and sign-in details</li>
              <li>Your linked devices</li>
              <li>Your synced lists of blocked apps and websites</li>
              <li>Feedback you sent while signed in</li>
            </ul>
          </div>

          <div className="glass-card !p-8">
            <h2 className={heading}>What is kept</h2>
            <ul className={`${list} list-disc`}>
              <li>
                Payment records, for as long as tax and accounting law requires.
                They no longer carry your email address.
              </li>
              <li>Usage statistics that aren&apos;t linked to your account</li>
            </ul>
            <p className="mt-4 text-gray-700 dark:text-gray-300">
              Deleting your account doesn&apos;t cancel a subscription bought
              through Google Play or the App Store. Cancel it there first.
            </p>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              More in our{" "}
              <Link href="/privacy" className={link}>
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </SectionShell>
    </div>
  );
}
