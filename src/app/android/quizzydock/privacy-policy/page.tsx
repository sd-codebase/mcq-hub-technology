import React from "react";
import { generatePageMetadata } from "@/lib/seo";
import {
  ANDROID_EFFECTIVE_DATE,
  ANDROID_OWNER,
  Ext,
  LegalShell,
  Mail,
  Section,
} from "@/components/legal/android/LegalShell";

export const metadata = generatePageMetadata({
  title: "Privacy Policy - QuizzyDock for Android",
  description:
    "Privacy policy for the QuizzyDock Android app published on Google Play by TickRight.dev.",
  path: "/android/quizzydock/privacy-policy",
  keywords: ["privacy policy", "QuizzyDock", "Android", "Google Play"],
  noIndex: true,
});

export default function AndroidPrivacyPolicyPage() {
  return (
    <LegalShell
      title="QuizzyDock Privacy Policy"
      subtitle="For the QuizzyDock app on Android (Google Play)"
    >
      <p className="text-sm text-gray-400">
        Effective date: {ANDROID_EFFECTIVE_DATE}
      </p>

      <p>
        This policy explains how the QuizzyDock Android app (package{" "}
        <code className="text-gray-200">com.krishna.jsleet.quizzydock</code>),
        published on Google Play by {ANDROID_OWNER} (&quot;we&quot;,
        &quot;us&quot;), handles information. It applies only to the Android
        app distributed through Google Play.
      </p>

      <Section heading="Information we collect">
        <p>
          QuizzyDock does not require an account. We do not ask for, collect,
          or store your name, email address, phone number, contacts, photos,
          or precise location.
        </p>
        <p>
          To deliver quiz content, the app requests questions from our servers
          at quizzydock.com. These requests include standard technical
          information such as your IP address and device/app details, which
          our hosting and database providers process to serve the content.
          Your quiz answers and scores stay on your device and are not sent to
          us.
        </p>
      </Section>

      <Section heading="Advertising">
        <p>
          The app shows ads, including optional rewarded ads, served by Google
          AdMob. Google and its partners may collect and use:
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li>Your device&apos;s Android advertising ID</li>
          <li>IP address and approximate (coarse) location derived from it</li>
          <li>Device information and ad interaction data</li>
        </ul>
        <p>
          This is used to show ads, measure them, prevent fraud and, where you
          allow it, personalise them. See{" "}
          <Ext href="https://policies.google.com/technologies/partner-sites">
            how Google uses information from apps that use its services
          </Ext>{" "}
          and{" "}
          <Ext href="https://policies.google.com/privacy">
            Google&apos;s Privacy Policy
          </Ext>
          .
        </p>
      </Section>

      <Section heading="Your choices and consent">
        <ul className="list-disc list-inside space-y-2">
          <li>
            If you are in the European Economic Area, the UK or Switzerland,
            the app shows Google&apos;s consent form before personalised ads
            are used. You can accept or decline.
          </li>
          <li>
            You can reset or delete your advertising ID, or opt out of ad
            personalisation, in your device&apos;s Settings &gt; Google &gt;
            Ads (or Settings &gt; Privacy &gt; Ads, depending on your device).
          </li>
          <li>
            You can stop all data collection by the app at any time by
            uninstalling it.
          </li>
        </ul>
      </Section>

      <Section heading="Data sharing">
        <p>
          We do not sell your personal information. Data is shared only with
          the service providers described above (Google AdMob for ads, and our
          hosting and database providers for content delivery).
        </p>
      </Section>

      <Section heading="Data retention and deletion">
        <p>
          Because the app has no accounts, we hold no personal profile that
          can be deleted. Server request logs are kept only as long as needed
          for operation and security. Data collected by Google AdMob is
          retained under Google&apos;s policies. For any privacy request,
          contact us using the email below.
        </p>
      </Section>

      <Section heading="Security">
        <p>
          All communication between the app and our servers uses encrypted
          HTTPS connections. No method of transmission or storage is
          completely secure, but we take reasonable measures to protect
          information.
        </p>
      </Section>

      <Section heading="Children">
        <p>
          QuizzyDock is intended for learners aged 13 and older and is not
          directed to children under 13. We do not knowingly collect personal
          information from children.
        </p>
      </Section>

      <Section heading="Changes to this policy">
        <p>
          We may update this policy from time to time. The effective date
          above shows when it last changed.
        </p>
      </Section>

      <Section heading="Contact us">
        <p>
          {ANDROID_OWNER}
          <br />
          Email: <Mail />
        </p>
      </Section>
    </LegalShell>
  );
}
