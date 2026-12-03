import type { Metadata } from "next";
import Link from "next/link";
import DocPage, { DocSection } from "@/components/ui/DocPage";

export const metadata: Metadata = {
  title: "Cekrec Privacy Policy",
  description: "What the Cekrec camera app uses and why.",
};

export default function CekrecPrivacyPage() {
  return (
    <DocPage
      eyebrow="Cekrec / Privacy"
      title="Privacy policy"
      intro={
        <>
          <p>Last updated: 3 December 2026</p>
          <p className="mt-4">
            Cekrec is a camera app for iPhone. It does not collect your data. It
            has no account, no ads, and no tracking.
          </p>
        </>
      }
    >
      <DocSection title="What Cekrec uses">
        <ul>
          <li>
            <strong>Camera:</strong> to show the live view and take photos. The
            app also looks for people in the live view to help you frame the
            photo. This happens on your iPhone, and the result is not saved. It
            does not identify who a person is.
          </li>
          <li>
            <strong>Photo library:</strong> to save the photos you take and to
            show your photos in the gallery. If you only allow some photos, the
            app only shows those.
          </li>
        </ul>
      </DocSection>

      <DocSection title="Where your photos go">
        <p>
          Photos you take are saved to the Photos app on your iPhone. Cekrec does
          not send them to us or to anyone else.
        </p>
        <p>
          If you use iCloud Photos, Apple handles the syncing. Cekrec may ask
          iOS to download one of your own photos from iCloud so it can show it
          in the gallery.
        </p>
      </DocSection>

      <DocSection title="Your choices">
        <p>
          You can turn off camera or photo access at any time in the iPhone
          Settings app. Features that need that access will stop working.
        </p>
      </DocSection>

      <DocSection title="Information from Apple">
        <p>
          If you choose to share crash and usage data with app developers, Apple
          may send us reports about how the app runs. If you test the app with
          TestFlight, Apple also shares tester details and the feedback you
          send.
        </p>
      </DocSection>

      <DocSection title="Changes and contact">
        <p>
          If this policy changes, the new version will be posted on this page.
        </p>
        <p>
          Questions? Email{" "}
          <a href="mailto:abraarjh@gmail.com">abraarjh@gmail.com</a> or see the{" "}
          <Link href="/cekrec/support">support page</Link>.
        </p>
      </DocSection>
    </DocPage>
  );
}
