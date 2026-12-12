import { Mail, Phone } from "lucide-react";
import { Button } from "../components/Button";
import { OfficeGrid, PageIntro } from "../components/SharedSections";
import { EMAIL_ADDRESS, PHONE_DISPLAY, PHONE_HREF } from "../data/siteData";

export default function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="Contact us"
        title="Let’s talk about what would help at home."
      >
        During an initial consultation, we discuss your needs, answer your
        questions, and work with you and your family on a personalized care plan.
      </PageIntro>

      <section className="site-width section-space">
        <div className="two-col body-copy">
          <div>
            <h2>Start a conversation.</h2>
            <p>
              You can call or email us with a general inquiry. Please avoid
              sending medical details by email.
            </p>
            <div className="hero-actions">
              <Button asChild size="lg">
                <a href={PHONE_HREF}>
                  <Phone />
                  Call {PHONE_DISPLAY}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={`mailto:${EMAIL_ADDRESS}`}>
                  <Mail />
                  Email us
                </a>
              </Button>
            </div>
          </div>
          <div>
            <h2>We’re here to listen.</h2>
            <p>
              Tell us a little about what would make the day easier, and ask any
              questions you have about care options.
            </p>
            <p>
              For now, please contact us by phone or email. Online inquiries are
              not available yet.
            </p>
          </div>
        </div>

        <div className="section-heading mt-16">
          <h2>Office directory.</h2>
        </div>
        <OfficeGrid />
      </section>
    </>
  );
}
