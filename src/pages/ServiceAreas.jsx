import {
  ContactBand,
  HeroActions,
  OfficeGrid,
  PageIntro,
} from "../components/SharedSections";

export default function ServiceAreas() {
  return (
    <>
      <PageIntro eyebrow="Service areas" title="Care close to home.">
        We offer in-home care in Fairfax and nearby communities. Call us about
        your address and the support you’re looking for.
      </PageIntro>

      <section className="site-width section-space">
        <div className="section-heading">
          <div>
            <h2>Our published office locations.</h2>
            <p>
              Office locations do not define service boundaries. Please call to
              confirm care availability where you live.
            </p>
          </div>
        </div>
        <OfficeGrid />
        <HeroActions />
      </section>

      <ContactBand />
    </>
  );
}
