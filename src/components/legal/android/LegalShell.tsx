import React from "react";

export const ANDROID_OWNER = "TickRight.dev";
export const ANDROID_SUPPORT_EMAIL = "shitaldound59@gmail.com";
export const ANDROID_EFFECTIVE_DATE = "November 13, 2026";

export function LegalShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-950 pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-teal-400 mb-4">
            {title}
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        <div className="bg-gradient-to-b from-gray-900 to-gray-950 p-6 sm:p-8 rounded-2xl border border-indigo-700/30 shadow-xl">
          <div className="space-y-8 text-gray-300">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function Section({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-indigo-400 mb-4">{heading}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function Mail({ email = ANDROID_SUPPORT_EMAIL }: { email?: string }) {
  return (
    <a
      href={`mailto:${email}`}
      className="text-indigo-400 hover:text-indigo-300 transition duration-150"
    >
      {email}
    </a>
  );
}

export function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-indigo-400 hover:text-indigo-300 transition duration-150"
    >
      {children}
    </a>
  );
}
