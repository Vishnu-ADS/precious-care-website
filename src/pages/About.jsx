import {
  ContactBand,
  HeroActions,
  PageIntro,
} from "../components/SharedSections";

const BASE = import.meta.env.BASE_URL;

const VIDEOS = [
  {
    src: `${BASE}media/care-21.23.12.mp4`,
    poster: `${BASE}media/care-21.23.12.jpg`,
    caption: `${BASE}captions/care-12.vtt`,
    title: "Time together in a living room",
    transcript:
      "Yeah, this one’s going to be the longer one, but you guys are doing amazing. I’ve got my blue on. This is good.",
  },
  {
    src: `${BASE}media/care-21.23.06.mp4`,
    poster: `${BASE}media/care-21.23.06.jpg`,
    caption: `${BASE}captions/care-06.vtt`,
    title: "A moment at home",
    transcript:
      "Okay, so it’s a little low, 103, 164, but what is usually his normal? What’s his normal? What’s his normal blood pressure?",
  },
  {
    src: `${BASE}media/care-21.23.02.mp4`,
    poster: `${BASE}media/care-21.23.02.jpg`,
    caption: `${BASE}captions/care-02.vtt`,
    title: "People gathered beside a bed",
    transcript:
      "Counting aloud from one through thirty-eight, followed by forty through forty-five.",
  },
];

const TEAM = [
  ["James D.", "Administrator"],
  ["Cassandra L.", "Nurse"],
  ["Mikee B.", "Caregiver"],
  ["John D.", "Coordinator"],
];

export default function About() {
  return (
    <>
      <PageIntro
        eyebrow="About Precious Care"
        title="Respect for the person. Care for the everyday."
      >
        We provide personalized in-home care, with comfort, dignity, and
        independence at the heart of how we help.
      </PageIntro>

      <section className="site-width section-space two-col body-copy">
        <div>
          <h2>We start by listening.</h2>
          <p>
            Your home and your routines are personal. We take time to understand
            what you need, what feels comfortable, and what matters to you and
            your family.
          </p>
          <p>
            Our support can include skilled nursing, help with everyday
            routines, companionship, and household assistance. We shape care
            around the person, not the other way around.
          </p>
          <HeroActions />
        </div>
        <div>
          <div className="eyebrow">What guides us</div>
          <h3>Respect</h3>
          <p>
            We honor your preferences, privacy, and ability to make decisions
            about your care.
          </p>
          <h3 className="mt-7">Integrity</h3>
          <p>
            We discuss care needs clearly and work with you on an appropriate
            plan.
          </p>
          <h3 className="mt-7">Empathy</h3>
          <p>
            We listen to you and your family, with attention to the small things
            that make a day more comfortable.
          </p>
        </div>
      </section>

      <section className="routine-band section-space">
        <div className="site-width">
          <h2>People behind Precious Care.</h2>
          <div className="team-list">
            {TEAM.map(([name, role]) => (
              <div key={name}>
                <h3>{name}</h3>
                <p>{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-width section-space">
        <div className="eyebrow">Everyday moments</div>
        <h2>A look at care at home.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-9">
          {VIDEOS.map((video) => (
            <figure key={video.src}>
              <video
                controls
                preload="none"
                playsInline
                poster={video.poster}
                className="w-full aspect-[9/16] rounded-md bg-secondary"
                aria-label={video.title}
              >
                <source src={video.src} type="video/mp4" />
                <track
                  kind="captions"
                  src={video.caption}
                  srcLang="en"
                  label="English"
                  default
                />
              </video>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                {video.title}
              </figcaption>
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer text-primary">
                  Transcript
                </summary>
                <p className="mt-2 text-muted-foreground">{video.transcript}</p>
              </details>
            </figure>
          ))}
        </div>
      </section>

      <ContactBand />
    </>
  );
}
