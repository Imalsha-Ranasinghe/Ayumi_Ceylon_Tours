
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Heart,
  Mountain,
  Palmtree,
  ShieldCheck,
  Sparkles,
  Waves,
} from "lucide-react";

import SiteHeader from "@/components/site-header";
import Reveal from "@/components/reveal";

const destinations = [
  {
    name: "Sigiriya",
    subtitle: "Ancient wonders & heritage",
    image:
      "https://images.unsplash.com/photo-1513415564515-763d91423bdd?w=900&q=85",
    className: "destination-large",
  },
  {
    name: "Ella",
    subtitle: "Mountains & scenic journeys",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=85",
    className: "",
  },
  {
    name: "Galle",
    subtitle: "Coastal charm & history",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900&q=85",
    className: "",
  },
  {
    name: "Mirissa",
    subtitle: "Tropical beaches & relaxation",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=85",
    className: "",
  },
];

const experiences = [
  {
    icon: <Mountain />,
    title: "Adventure & Nature",
    description: "Discover scenic mountains, waterfalls and beautiful hiking trails.",
  },
  {
    icon: <Compass />,
    title: "Culture & Heritage",
    description: "Experience ancient cities, temples and Sri Lankan traditions.",
  },
  {
    icon: <Palmtree />,
    title: "Wildlife & Safari",
    description: "Explore national parks and encounter incredible wildlife.",
  },
  {
    icon: <Waves />,
    title: "Beach Escapes",
    description: "Relax on tropical beaches and enjoy the Indian Ocean.",
  },
];

const reasons = [
  {
    icon: <Heart />,
    title: "Personalized Experiences",
    description: "Trips thoughtfully planned around your interests and travel style.",
  },
  {
    icon: <ShieldCheck />,
    title: "Reliable Travel Support",
    description: "Helpful local assistance throughout your Sri Lankan journey.",
  },
  {
    icon: <Sparkles />,
    title: "Authentic Discoveries",
    description: "Explore the island beyond the ordinary tourist experience.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-overlay" />

          <div className="hero-content">
            <span className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" />
              YOUR JOURNEY BEGINS HERE
            </span>

            <h1>
              Discover the
              <br />
              <em>Magic</em> of Sri Lanka
            </h1>

            <p>
              From misty mountains to golden shores, experience
              the beauty, culture and unforgettable moments of
              the Pearl of the Indian Ocean.
            </p>

            <div className="hero-actions">
              <a href="#destinations" className="button button-gold">
                Explore Sri Lanka <ArrowUpRight size={18} />
              </a>

              <a href="#experiences" className="hero-secondary">
                Discover Experiences <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="hero-bottom">
            <span>AN ISLAND FULL OF WONDERS</span>
            <span>07°52&apos; N — 80°46&apos; E</span>
          </div>

          <div className="hero-scroll">
            <span />
            SCROLL TO EXPLORE
          </div>
        </section>

        {/* INTRODUCTION */}
        <Reveal>
          <section className="intro-section section-padding" id="story">
            <div className="intro-label">
              <span className="eyebrow">WELCOME TO SRI LANKA</span>
            </div>

            <div className="intro-content">
              <h2>
                A little island.
                <br />
                <em>A thousand stories.</em>
              </h2>

              <p>
                Let the journey take you through ancient kingdoms,
                lush tea plantations, vibrant culture and
                breathtaking coastlines. Discover Sri Lanka at
                your own pace with thoughtfully planned travel
                experiences.
              </p>

              <a href="#destinations" className="text-link">
                Discover Sri Lanka <ArrowUpRight size={17} />
              </a>
            </div>
          </section>
        </Reveal>

        {/* DESTINATIONS */}
        <Reveal>
          <section className="destinations-section section-padding" id="destinations">
            <div className="section-heading">
              <div>
                <span className="eyebrow">PLACES TO FALL IN LOVE WITH</span>
                <h2>
                  Explore the <em>Island</em>
                </h2>
              </div>

              <a href="#booking" className="text-link">
                Explore all destinations <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="destination-grid">
              {destinations.map((destination, index) => (
                <a
                  href="#booking"
                  className={`destination-card ${destination.className}`}
                  key={destination.name}
                >
                  <div
                    className="destination-image"
                    style={{ backgroundImage: `url(${destination.image})` }}
                  />

                  <div className="destination-number">
                    0{index + 1}
                  </div>

                  <div className="destination-info">
                    <span>{destination.subtitle}</span>
                    <h3>{destination.name}</h3>
                  </div>

                  <span className="destination-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </a>
              ))}
            </div>
          </section>
        </Reveal>

        {/* EXPERIENCES */}
        <section className="experiences-section section-padding" id="experiences">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FIND YOUR KIND OF JOURNEY</span>
              <h2>
                Experiences for <em>Everyone</em>
              </h2>
            </div>
          </div>

          <div className="experience-grid">
            {experiences.map((experience, index) => (
              <Reveal key={experience.title} delay={index * 0.12}>
                <article className="experience-card">
                  <div className="experience-icon">
                    {experience.icon}
                  </div>
                  <h3>{experience.title}</h3>
                  <p>{experience.description}</p>
                  <a href="#booking">
                    <ArrowUpRight size={19} />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FEATURED TOUR */}
        <section className="featured-section" id="tours">
          <div className="featured-image" />

          <div className="featured-content">
            <span className="eyebrow">A JOURNEY TO REMEMBER</span>
            <h2>
              The Best of
              <br />
              <em>Ceylon</em>
            </h2>

            <p>
              Experience the highlights of Sri Lanka in one
              unforgettable journey. Explore cultural treasures,
              scenic highlands and tropical coastal escapes.
            </p>

            <div className="tour-details">
              <div>
                <strong>10–12</strong>
                <span>DAYS</span>
              </div>
              <div>
                <strong>Island</strong>
                <span>DISCOVERY</span>
              </div>
              <div>
                <strong>Private</strong>
                <span>EXPERIENCE</span>
              </div>
            </div>

            <a href="#booking" className="button button-gold">
              Discover the Journey <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="why-section section-padding" id="about">
          <div className="why-heading">
            <span className="eyebrow">THE AYUMI EXPERIENCE</span>
            <h2>
              Travel differently.
              <br />
              <em>Travel meaningfully.</em>
            </h2>
          </div>

          <div className="why-grid">
            {reasons.map((reason) => (
              <article className="why-card" key={reason.title}>
                <div className="why-icon">{reason.icon}</div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* BOOKING CTA */}
        <section className="booking-section" id="booking">
          <div className="booking-overlay" />
          <div className="booking-content">
            <span className="eyebrow">YOUR SRI LANKAN STORY AWAITS</span>
            <h2>
              Let&apos;s plan your
              <br />
              <em>dream journey.</em>
            </h2>
            <p>
              Tell us what you dream of experiencing.
              We&apos;ll help you plan a journey to remember.
            </p>

            <a href="#contact" className="button button-gold">
              Start Planning <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand footer-logo">
              <span className="brand-mark">A</span>
              <span className="brand-name">
                AYUMI
                <small>CEYLON TOURS</small>
              </span>
            </a>

            <p>
              Discover Sri Lanka through meaningful journeys,
              beautiful places and unforgettable experiences.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <a href="#destinations">Destinations</a>
            <a href="#experiences">Experiences</a>
            <a href="#tours">Tour Packages</a>
            <a href="#about">About Us</a>
          </div>

          <div className="footer-links">
            <h4>Get in Touch</h4>
            <a href="#contact">Contact Us</a>
            <a href="#booking">Plan Your Trip</a>
            <span>Sri Lanka</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Ayumi Ceylon Tours. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
