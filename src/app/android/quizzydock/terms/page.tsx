import React from "react";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import {
  ANDROID_EFFECTIVE_DATE,
  ANDROID_OWNER,
  LegalShell,
  Mail,
  Section,
} from "@/components/legal/android/LegalShell";

export const metadata = generatePageMetadata({
  title: "Terms of Service - QuizzyDock for Android",
  description: "Terms of service for the QuizzyDock Android app.",
  path: "/android/quizzydock/terms",
  keywords: ["QuizzyDock", "terms of service", "Android"],
  noIndex: true,
});

export default function AndroidTermsPage() {
  return (
    <LegalShell
      title="QuizzyDock Terms of Service"
      subtitle="For the QuizzyDock app on Android (Google Play)"
    >
      <p className="text-sm text-gray-400">
        Effective date: {ANDROID_EFFECTIVE_DATE}
      </p>

      <Section heading="Agreement">
        <p>
          These terms govern your use of the QuizzyDock Android app, published
          on Google Play by {ANDROID_OWNER}. By installing or using the app,
          you agree to them. If you do not agree, please uninstall the app.
        </p>
      </Section>

      <Section heading="Use of the app">
        <ul className="list-disc list-inside space-y-2">
          <li>The app is free to use and is supported by ads.</li>
          <li>
            You may use it for personal, non-commercial learning. You may not
            copy, scrape, resell or redistribute its content, or interfere
            with its operation or its ads.
          </li>
          <li>You must be at least 13 years old to use the app.</li>
        </ul>
      </Section>

      <Section heading="Content">
        <p>
          Questions and explanations are provided for educational purposes.
          We work to keep them accurate but do not guarantee that all content
          is complete, current or error-free, or that it will lead to any
          particular exam or interview result.
        </p>
      </Section>

      <Section heading="Advertising">
        <p>
          The app displays ads served by Google AdMob, including optional
          rewarded ads. How ad data is handled is described in our{" "}
          <Link
            href="/android/quizzydock/privacy-policy"
            className="text-indigo-400 hover:text-indigo-300"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section heading="Intellectual property">
        <p>
          The app, its design and its content are owned by {ANDROID_OWNER} or
          its licensors and are protected by law. These terms do not transfer
          any ownership to you.
        </p>
      </Section>

      <Section heading="Disclaimer and limitation of liability">
        <p>
          The app is provided &quot;as is&quot; and &quot;as available&quot;
          without warranties of any kind. To the extent permitted by law,{" "}
          {ANDROID_OWNER} is not liable for any indirect or consequential
          loss arising from your use of the app. Nothing in these terms limits
          rights you have under applicable consumer protection law.
        </p>
      </Section>

      <Section heading="Changes and termination">
        <p>
          We may update the app or these terms, or discontinue the app, at
          any time. Continued use after changes means you accept the updated
          terms.
        </p>
      </Section>

      <Section heading="Contact">
        <p>
          {ANDROID_OWNER}
          <br />
          Email: <Mail />
        </p>
      </Section>
    </LegalShell>
  );
}
