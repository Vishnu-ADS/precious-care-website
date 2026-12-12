import { ServiceGrid } from "../components/ServiceCard";
import { ContactBand, PageIntro } from "../components/SharedSections";

export default function Services() {
  return (
    <>
      <PageIntro
        eyebrow="Our services"
        title="What kind of help would make the day easier?"
      >
        Whether you need skilled nursing or a hand with everyday life, we can
        talk through the support that fits your needs.
      </PageIntro>

      <section className="site-width section-space">
        <ServiceGrid />
        <div className="two-col body-copy mt-14">
          <div>
            <h2>Different needs. Thoughtful support.</h2>
            <p>
              Skilled nursing addresses medical care needs. Personal care helps
              with bathing, dressing, mobility, and other routines. Companion
              care brings conversation and shared activities into the day.
            </p>
          </div>
          <div>
            <p>
              Housekeeping helps make your home comfortable and manageable.
              Medicaid waiver support helps eligible families explore care
              options and understand the process.
            </p>
            <p>
              We’ll help you understand the differences and discuss what is
              appropriate for your care plan.
            </p>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
