import {
  ContactBand,
  HeroActions,
  PageIntro,
  SupportList,
} from "../components/SharedSections";

export default function Training() {
  return (
    <>
      <PageIntro
        eyebrow="Home Health Aide training"
        title="Build skills for thoughtful care at home."
      >
        Our Home Health Aide training in Fairfax combines virtual instruction
        with hands-on, in-person training.
      </PageIntro>

      <section className="site-width section-space two-col body-copy">
        <div>
          <h2>A practical foundation.</h2>
          <SupportList
            items={["Personal care", "Safety and hygiene", "Communication"]}
          />
          <p>
            Call (703) 425-2273 for the current training schedule and enrollment
            details.
          </p>
          <HeroActions />
        </div>
        <div>
          <h2>Who can enroll?</h2>
          <SupportList
            items={[
              "Minimum age of 18",
              "High school diploma or equivalent",
              "No prior healthcare experience required",
            ]}
          />
          <p>
            Talk with us about current enrollment details and the in-person
            portion of training in Fairfax.
          </p>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
