import { SERVICES } from "../data/siteData";
import {
  ContactBand,
  HeroActions,
  PageIntro,
  SupportList,
} from "../components/SharedSections";
import nursingImg from "../assets/nursing.webp";
import companionshipImg from "../assets/companionship.webp";
import mobilityImg from "../assets/mobility.webp";

const SERVICE_PHOTOS = {
  "/private-duty-nursing": {
    src: nursingImg,
    alt: "Two people beside a wheelchair indoors.",
  },
  "/companion-care": {
    src: companionshipImg,
    alt: "Two people seated together in a living room.",
  },
  "/personal-care": {
    src: mobilityImg,
    alt: "People beside a seated person in a wheelchair at home.",
  },
};

export function ServicePage({ path }) {
  const service = SERVICES.find((s) => s.path === path);
  if (!service) return null;

  const photo = SERVICE_PHOTOS[path];

  return (
    <>
      <PageIntro eyebrow={service.name} title={service.heading}>
        {service.intro}
      </PageIntro>

      <section className="site-width section-space">
        <div className="two-col">
          <div className="body-copy">
            <h2>
              {path === "/personal-care"
                ? "Personal routines and mobility support."
                : "How we can help."}
            </h2>
            <SupportList items={service.items} />
            <p>{service.note}</p>
            <HeroActions
              label={
                path === "/medicaid-waiver-programs"
                  ? "Ask About Waiver Eligibility"
                  : "Request a Consultation"
              }
            />
          </div>

          {photo ? (
            <img
              className="detail-photo"
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
            />
          ) : (
            <div className="body-copy">
              <div className="eyebrow">Let’s talk about your day</div>
              <h2>Start with what matters to you.</h2>
              <p>
                Tell us what would make the day easier. We’ll listen, answer
                your questions, and discuss support that fits your situation.
              </p>
              <p>
                During an initial consultation, we work with you and your family
                on a personalized care plan.
              </p>
            </div>
          )}
        </div>
      </section>

      <ContactBand />
    </>
  );
}
