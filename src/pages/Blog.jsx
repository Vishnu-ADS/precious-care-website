import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FAQ } from "../components/FAQ";
import { ContactBand, PageIntro } from "../components/SharedSections";

export default function Blog() {
  return (
    <>
      <PageIntro
        eyebrow="Care resources"
        title="A place to start your care questions."
      >
        If you’re exploring support at home, these common questions may help.
        We’re also happy to talk with you about your situation.
      </PageIntro>

      <section className="site-width section-space max-w-4xl">
        <h2 className="mb-7">Care FAQs.</h2>
        <FAQ />
        <Link to="/contact" className="text-link mt-7">
          Talk with Precious Care
          <ArrowRight size={17} />
        </Link>
      </section>

      <ContactBand />
    </>
  );
}
