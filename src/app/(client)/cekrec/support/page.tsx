import type { Metadata } from "next";
import Link from "next/link";
import DocPage, { DocSection } from "@/components/ui/DocPage";

export const metadata: Metadata = {
  title: "Cekrec Support",
  description: "Help for the Cekrec camera app.",
};

export default function CekrecSupportPage() {
  return (
    <DocPage
      eyebrow="Cekrec / Support"
      title="Support"
      intro={
        <p>
          Need help with Cekrec? Email{" "}
          <a className="underline" href="mailto:abraarjh@gmail.com">
            abraarjh@gmail.com
          </a>
          . Please include your iPhone model and iOS version.
        </p>
      }
    >
      <DocSection title="The camera is black">
        <p>
          Open the Settings app on your iPhone, find Cekrec, and turn on Camera.
          Then close Cekrec and open it again.
        </p>
      </DocSection>

      <DocSection title="My photos do not show in the gallery">
        <p>
          Open the Settings app, find Cekrec, and check the Photos access. If
          you only allowed some photos, the gallery only shows those.
        </p>
      </DocSection>

      <DocSection title="How do I change the guide lines?">
        <p>
          Tap the button to the right of the shutter. It switches between no
          guide, rule of thirds, and symmetry.
        </p>
      </DocSection>

      <DocSection title="Where are my photos saved?">
        <p>In the Photos app on your iPhone.</p>
      </DocSection>

      <DocSection title="Which iPhones work?">
        <p>Cekrec needs an iPhone with iOS 26.4 or later.</p>
      </DocSection>

      <DocSection title="Privacy">
        <p>
          Read the <Link href="/cekrec/privacy">privacy policy</Link>.
        </p>
      </DocSection>
    </DocPage>
  );
}
