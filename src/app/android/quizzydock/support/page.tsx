import React from "react";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import {
  ANDROID_OWNER,
  LegalShell,
  Mail,
  Section,
} from "@/components/legal/android/LegalShell";

export const metadata = generatePageMetadata({
  title: "Support - QuizzyDock for Android",
  description: "Help and contact information for the QuizzyDock Android app.",
  path: "/android/quizzydock/support",
  keywords: ["QuizzyDock", "support", "help", "Android"],
  noIndex: true,
});

export default function AndroidSupportPage() {
  return (
    <LegalShell
      title="QuizzyDock Support"
      subtitle="Help for the QuizzyDock app on Android (Google Play)"
    >
      <Section heading="Contact us">
        <p>
          Questions, bug reports or feedback? Email us at <Mail /> and we will
          reply as soon as we can, usually within 2 business days.
        </p>
        <p>
          To help us fix a problem, please include your phone model, Android
          version, the app version (shown at the bottom of the home screen),
          and the steps that led to the issue.
        </p>
      </Section>

      <Section heading="Frequently asked questions">
        <div>
          <h3 className="font-semibold text-white">Do I need an account?</h3>
          <p>No. QuizzyDock works without sign-up or login.</p>
        </div>
        <div>
          <h3 className="font-semibold text-white">
            Questions are not loading. What should I do?
          </h3>
          <p>
            QuizzyDock needs an internet connection to fetch questions. Check
            your connection, then close and reopen the app. Updating to the
            latest version from Google Play also helps.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white">
            How do I control the ads I see?
          </h3>
          <p>
            You can opt out of personalised ads or reset your advertising ID
            in your device&apos;s Settings &gt; Google &gt; Ads. Users in the
            EEA, UK and Switzerland can also choose in the consent form shown
            by the app.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white">
            How do I delete my data?
          </h3>
          <p>
            The app has no accounts and stores your progress only on your
            device. Uninstalling the app removes it. For any other privacy
            request, email <Mail />.
          </p>
        </div>
      </Section>

      <Section heading="Legal">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <Link
              href="/android/quizzydock/privacy-policy"
              className="text-indigo-400 hover:text-indigo-300"
            >
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link
              href="/android/quizzydock/terms"
              className="text-indigo-400 hover:text-indigo-300"
            >
              Terms of Service
            </Link>
          </li>
        </ul>
        <p className="text-sm text-gray-400">
          QuizzyDock for Android is published by {ANDROID_OWNER}.
        </p>
      </Section>
    </LegalShell>
  );
}
