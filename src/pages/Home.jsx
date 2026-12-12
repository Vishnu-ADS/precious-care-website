import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  HandHeart,
  HeartHandshake,
  Home as HomeIcon,
  MapPin,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import groupImg from "../assets/group.webp";
import { PhotoSlideshow } from "../components/PhotoSlideshow";
import { ServiceGrid } from "../components/ServiceCard";
import { FAQ } from "../components/FAQ";
import { ContactBand, HeroActions } from "../components/SharedSections";

const PRINCIPLES = [
  {
    icon: Check,
    title: "A plan shaped around you",
    text: "Your needs, preferences, and daily rhythms guide your personalized care plan.",
  },
  {
    icon: UsersRound,
    title: "The right support for your needs",
    text: "Skilled nurses and home health aides provide support appropriate to your care plan.",
  },
  {
    icon: HandHeart,
    title: "Respect in every interaction",
    text: "We keep dignity, comfort, and independence at the center of care.",
  },
];

export default function Home() {
  return (
    <>
      <section className="site-width home-hero">
        <div>
          <div className="eyebrow">A little help. A familiar home.</div>
          <h1>Home Care That Feels Like Family</h1>
          <p className="hero-description">
            If you’re looking for help at home for yourself or someone you love,
            we can talk through what would make the day easier. We provide
            in-home nursing, companionship, and help with everyday routines,
            with care tailored to each person’s needs.
          </p>
          <HeroActions />
          <p className="hero-footnote">
            <MapPin size={14} />
            Serving Fairfax and nearby communities
          </p>
        </div>
        <div>
          <img
            src={groupImg}
            alt="Group gathered for a photo indoors."
            width={1181}
            height={768}
            className="hero-photo"
            fetchPriority="high"
          />
          <div className="photo-note">
            <span>Precious Care at Home Services</span>
            <span>People at the heart of care.</span>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="site-width trust-inner">
          <span>
            <ShieldCheck size={19} />
            Medicaid certified
          </span>
          <span>
            <HeartHandshake size={19} />
            Personalized care plans
          </span>
          <span>
            <HomeIcon size={19} />
            Comfort of your own home
          </span>
          <span>
            <HandHeart size={19} />
            Dignity &amp; independence
          </span>
        </div>
      </div>

      <section className="site-width section-space">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Our services</div>
            <h2>Find the right kind of support.</h2>
            <p>From a little help with the everyday to skilled care at home.</p>
          </div>
          <Link to="/services" className="text-link">
            View all services
            <ArrowRight size={17} />
          </Link>
        </div>
        <div className="w-full max-w-[590px] mx-auto mb-10">
          <PhotoSlideshow />
        </div>
        <ServiceGrid />
      </section>

      <section className="routine-band section-space">
        <div className="site-width two-col">
          <div className="body-copy">
            <div className="eyebrow">Your life. Your routine.</div>
            <h2>
              Care that respects
              <br />
              your routine.
            </h2>
            <p>
              Home is where you know the small things: how you like your tea,
              when you start your morning, and what makes you comfortable.
            </p>
            <p>
              We support seniors and people with disabilities or other support
              needs. We listen to what matters to you and help make everyday life
              more manageable, without losing what makes it yours.
            </p>
            <Link to="/about" className="text-link mt-7">
              Get to know Precious Care
              <ArrowRight size={17} />
            </Link>
          </div>
          <div>
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="principle">
                  <Icon size={23} />
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="site-width section-space">
        <div className="payment-section">
          <div className="eyebrow justify-center">Understanding your options</div>
          <h2>Questions about paying for care?</h2>
          <p>
            We’re Medicaid certified. Our published long-term care insurance
            information lists the following names:
          </p>
          <div className="plan-list">
            <span>Aetna</span>
            <span>Anthem</span>
            <span>United</span>
            <span>Sentara</span>
            <span>Molina</span>
          </div>
          <p>
            Every plan is different. Call us to confirm your specific plan,
            benefits, and what may be available for your situation.
          </p>
          <Link to="/medicaid-waiver-programs" className="text-link mt-6">
            Explore Medicaid waiver support
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="site-width section-space border-t border-border">
        <div className="two-col">
          <div>
            <div className="eyebrow">A few helpful answers</div>
            <h2>Common questions.</h2>
            <p className="text-muted-foreground mt-5">
              You don’t need to have everything figured out before we talk.
            </p>
            <Link to="/contact" className="text-link mt-6">
              Ask us a question
              <ArrowRight size={17} />
            </Link>
          </div>
          <FAQ />
        </div>
      </section>

      <ContactBand />
    </>
  );
}
