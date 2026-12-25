import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Play, ArrowRight } from "lucide-react";
import { asset } from "../../shared";

const heroSlides = [
  {
    eyebrow: "Software systems engineered for measurable growth",
    title: "Build the digital bridge between your business goals and technology execution.",
    text: "Logicbridge helps organizations plan, build, secure and grow modern software platforms with practical engineering and transparent delivery.",
    image: asset("photos/team-engineering.jpg"),
  },
  {
    eyebrow: "Digital delivery with clarity",
    title: "From idea to production with the right team beside you.",
    text: "We combine development, QA, analytics, cybersecurity, marketing and project management so every release has a clear business purpose.",
    image: asset("photos/web-development.jpg"),
  },
  {
    eyebrow: "Better systems, better decisions",
    title: "Connect applications, data and operations into one reliable flow.",
    text: "Our team helps you move from disconnected tools to stable platforms, useful reports and workflows your users can trust.",
    image: asset("photos/data-analytics.jpg"),
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const slide = heroSlides[active];

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero dynamic-hero relative overflow-hidden">
      <div className="hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow">{slide.eyebrow}</p>

          <h1>{slide.title}</h1>

          <p className="hero-lede">{slide.text}</p>

          <div className="hero-actions">
            <Link className="button primary" to="/contact">
              Start a Project <ArrowRight size={18} strokeWidth={2} />
            </Link>

            <Link className="button secondary" to="/services">
              Explore Services
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-4 text-sm font-semibold text-white/90">
            <button className="flex items-center gap-2 w-12 h-12 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 transition-all text-white" aria-label="Watch overview">
              <Play size={16} strokeWidth={2.5} />
            </button>
            <span>Watch overview</span>
          </div>

          <div
            className="hero-tabs mt-12"
            aria-label="Hero slide selector"
          >
            {heroSlides.map((item, index) => (
              <button
                key={item.title}
                className={active === index ? "active" : ""}
                type="button"
                onClick={() => setActive(index)}
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>

        <div className="hero-photo-card reveal">
          <img src={slide.image} alt="" />

          <div className="hero-photo-caption">
            <span>Logicbridge Delivery System</span>
            <strong>Plan. Build. Test. Grow.</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
