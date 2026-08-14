import type { Metadata } from "next";

import Container from "@/components/layout/Container";
import { BUSINESS } from "@/config/business";

export const metadata: Metadata = {
  title: "Privacy Policy | Rabbit's Foot Owner Hub",
  description:
    "Read the privacy policy for Rabbit's Foot Owner Hub, including how customer, estimate, invoice, and business information is handled.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="overflow-hidden">
      <section className="px-4 pb-24 pt-32 sm:px-6 sm:pt-36 lg:px-8">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="rounded-[2rem] bg-[#101210] px-7 py-12 text-white shadow-[0_30px_90px_rgba(0,0,0,0.22)] sm:px-12 sm:py-16">
              <p className="rf-eyebrow text-[#84bd00]">Rabbit&apos;s Foot</p>

              <h1 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
                Privacy Policy
              </h1>

              <p className="mt-5 text-white/70">
                Effective date: August 1, 2026
              </p>
            </div>

            <div className="mt-10 space-y-10 rounded-[2rem] border border-neutral-200 bg-white p-7 shadow-sm sm:p-10">
              <section>
                <h2 className="text-2xl font-black text-black">
                  Overview
                </h2>

                <p className="mt-4 leading-8 text-neutral-600">
                  Rabbit&apos;s Foot Owner Hub respects your privacy. This
                  Privacy Policy explains how information is collected, used,
                  stored, and protected when you use the Rabbit&apos;s Foot
                  Owner Hub application and related services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-black">
                  Information We Collect
                </h2>

                <p className="mt-4 leading-8 text-neutral-600">
                  The application may process information entered by the user,
                  including:
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-neutral-600">
                  <li>Customer names</li>
                  <li>Phone numbers</li>
                  <li>Email addresses</li>
                  <li>Service addresses</li>
                  <li>Estimate information</li>
                  <li>Invoice information</li>
                  <li>Job descriptions and notes</li>
                  <li>Business records created inside the application</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-black text-black">
                  How We Use Information
                </h2>

                <p className="mt-4 leading-8 text-neutral-600">
                  Information is used to provide the application&apos;s core
                  business-management features, including customer management,
                  estimate creation, invoice creation, document generation,
                  record keeping, and user-requested communications.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-black">
                  Data Storage
                </h2>

                <p className="mt-4 leading-8 text-neutral-600">
                  Information may be stored on the user&apos;s device and, when
                  enabled, through authorized cloud or service providers used
                  by Rabbit&apos;s Foot Owner Hub.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-black">
                  Data Sharing
                </h2>

                <p className="mt-4 leading-8 text-neutral-600">
                  Rabbit&apos;s Foot does not sell personal information.
                  Information may be shared only when necessary to provide a
                  requested feature, comply with legal obligations, protect
                  users or the service, or work with service providers acting
                  on our behalf.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-black">
                  Third-Party Services
                </h2>

                <p className="mt-4 leading-8 text-neutral-600">
                  The application may use third-party services such as Google
                  Play Services, email-delivery providers, hosting services,
                  analytics providers, or cloud-storage providers. Those
                  services may process information under their own privacy
                  policies.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-black">
                  Data Security
                </h2>

                <p className="mt-4 leading-8 text-neutral-600">
                  Reasonable administrative and technical safeguards are used
                  to protect information. However, no storage or transmission
                  method can be guaranteed to be completely secure.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-black">
                  Data Retention and Deletion
                </h2>

                <p className="mt-4 leading-8 text-neutral-600">
                  Information is retained only as long as reasonably necessary
                  to provide the application&apos;s features or meet legal and
                  operational requirements. Users may request deletion of
                  personal information by contacting Rabbit&apos;s Foot using
                  the contact information below.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-black">
                  Children&apos;s Privacy
                </h2>

                <p className="mt-4 leading-8 text-neutral-600">
                  Rabbit&apos;s Foot Owner Hub is not directed to children
                  under 13, and we do not knowingly collect personal
                  information from children under 13.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-black">
                  Changes to This Policy
                </h2>

                <p className="mt-4 leading-8 text-neutral-600">
                  This Privacy Policy may be updated periodically. Any updates
                  will be posted on this page with a revised effective date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black text-black">
                  Contact
                </h2>

                <div className="mt-4 space-y-2 leading-8 text-neutral-600">
                  <p>Rabbit&apos;s Foot</p>
                  <p>
                    Website:{" "}
                    <a
                      href="https://callrabbitsfoot.com"
                      className="font-bold text-black underline"
                    >
                      callrabbitsfoot.com
                    </a>
                  </p>
                  <p>
                    Email:{" "}
                    <a
                      href="mailto:support@callrabbitsfoot.com"
                      className="font-bold text-black underline"
                    >
                      support@callrabbitsfoot.com
                    </a>
                  </p>
                  <p>
                    Phone:{" "}
                    <a
                      href={BUSINESS.phone.tel}
                      className="font-bold text-black underline"
                    >
                      {BUSINESS.phone.display}
                    </a>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
