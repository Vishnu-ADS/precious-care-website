import { PageIntro } from "../components/SharedSections";
import { EMAIL_ADDRESS } from "../data/siteData";

export default function PrivacyPolicy() {
  return (
    <>
      <PageIntro eyebrow="Privacy" title="Privacy policy.">
        Information about your privacy and this website.
      </PageIntro>

      <section className="site-width section-space body-copy max-w-4xl">
        <h2>Original privacy policy.</h2>
        <p>
          Our existing privacy policy is dated January 2, 2025. You can access
          it on our original website.
        </p>
        <a
          className="text-link mt-5 underline"
          href="https://www.preciouscarehs.com/privacy-policy/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read the January 2, 2025 privacy policy
        </a>

        <div className="privacy-note">
          <p className="!mt-0">
            The original policy is being reviewed against this rebuilt website’s
            contact options and visitor analytics before launch. This page does
            not make new compliance assurances.
          </p>
        </div>

        <h2 className="mt-10">Contacting us.</h2>
        <p>
          This website currently has no online inquiry form or user sign-in.
          Calling opens your phone service; email links open your email service.
          Those services and our agency receive the information you choose to
          share. Directions links open Google Maps, which receives your map
          request and handles it under Google’s privacy policy.
        </p>

        <h2 className="mt-10">Website visitor analytics.</h2>
        <p>
          On the published website, page visits and clicks are recorded for
          every visitor. Lovable’s analytics uses no cookies, stores nothing on
          your device, does not keep IP addresses, and does not identify
          visitors.
        </p>
        <p>
          It records pages visited, where visitors came from, country, browser,
          operating system, device type, time on the site, page loading speed,
          errors, and clicks on buttons and links. Detailed data is kept for 90
          days and daily summaries for one year.
        </p>
        <p>
          Lovable collects this data for us.{" "}
          <a
            className="text-primary underline"
            href="https://lovable.dev/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lovable’s privacy policy
          </a>{" "}
          explains how it handles it.
        </p>

        <h2 className="mt-10">Fonts and contact details.</h2>
        <p>
          Google Fonts supplies the typefaces used on this website. Your browser
          requests them from Google, which receives connection information such
          as your IP address and browser details. For privacy questions, email{" "}
          <a
            className="text-primary underline"
            href={`mailto:${EMAIL_ADDRESS}`}
          >
            {EMAIL_ADDRESS}
          </a>
          .
        </p>
      </section>
    </>
  );
}
