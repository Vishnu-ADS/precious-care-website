import { ExternalLink } from "lucide-react";
import { Button } from "../components/Button";
import {
  ContactBand,
  PageIntro,
  SupportList,
} from "../components/SharedSections";
import { CAREERS_APPLY_URL } from "../data/siteData";

export default function Careers() {
  return (
    <>
      <PageIntro
        eyebrow="Careers"
        title="Bring compassion to someone’s everyday."
      >
        If you’re reliable, compassionate, and interested in helping people at
        home, we invite you to explore work with Precious Care.
      </PageIntro>

      <section className="site-width section-space two-col body-copy">
        <div>
          <h2>Work that puts people first.</h2>
          <p>
            We look for caregivers who respect each person’s choices and bring
            care and attention to daily routines.
          </p>
          <p>
            Contact us for current opportunities or use our existing application
            to tell us about yourself.
          </p>
          <Button asChild size="lg" className="mt-7">
            <a
              href={CAREERS_APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply Now
              <ExternalLink />
            </a>
          </Button>
        </div>
        <div>
          <h2>Growing together.</h2>
          <SupportList
            items={[
              "Flexible hours",
              "Ongoing training",
              "A supportive workplace",
              "Opportunities to grow",
            ]}
          />
          <p>Application opens on our original website.</p>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
