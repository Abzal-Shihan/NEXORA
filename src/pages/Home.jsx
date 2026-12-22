import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  GraduationCap,
  MapPin,
} from "lucide-react";

import { colleges } from "../data/colleges";
import { WHATSAPP_LINK } from "../constants/contact";
import "./Home.css";
const preferredCollegeIds = [1, 2, 4];
const preferredColleges = colleges.filter((college) =>
  preferredCollegeIds.includes(college.id)
);

function Home() {
  const [activeCollege, setActiveCollege] = useState(0);

  // AUTOMATIC CAROUSEL
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCollege((current) =>
        (current + 1) % preferredColleges.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="home-page">

      {/* HERO SECTION */}

      <section className="hero-section">

        {/* LEFT CONTENT */}

        <div className="hero-content">

          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow-line"></span>
            YOUR JOURNEY. OUR GUIDANCE.
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            Your Future
            <br />
            Begins <span>Here.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Discover the right college, explore your opportunities,
            and take the next step towards a future full of possibilities.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <Link to="/courses" className="hero-primary-btn">
              Explore Colleges
              <ArrowUpRight size={18} />
            </Link>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="hero-secondary-btn"
            >
              Talk to an Advisor
            </a>
          </motion.div>

          {/* TRUST DETAILS */}

          <motion.div
            className="hero-trust"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            <div className="trust-item">
              <GraduationCap size={19} />
              <span>College Guidance</span>
            </div>

            <div className="trust-divider"></div>

            <div className="trust-item">
              <MapPin size={18} />
              <span>Kerala & Karnataka</span>
            </div>
          </motion.div>

        </div>

        {/* FULL-PAGE HERO BACKGROUND */}

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1 }}
        >

          <div className="hero-image"></div>

          <div className="hero-image-overlay"></div>

        </motion.div>

      </section>

      {/* BOTTOM INTRODUCTION */}

      <section className="home-intro">

        <div className="intro-heading">
          <span className="section-eyebrow">
            A CLEARER WAY FORWARD
          </span>

          <h2>
            The right next step starts with
            <span> the right guidance.</span>
          </h2>
        </div>

        <div className="intro-content">
          <p>
            Choosing where to study is a big decision. Explore colleges and
            courses across Kerala and Karnataka, then connect with our team
            for help understanding your options and admission next steps.
          </p>

          <Link to="/courses" className="intro-link">
            Explore colleges
            <ArrowRight size={17} />
          </Link>
        </div>

      </section>

      {/* PREFERRED COLLEGES CAROUSEL */}

      <section className="preferred-colleges">

        {/* SECTION HEADING */}

        <div className="preferred-heading">

          <span className="section-eyebrow">
            OUR PREFERRED INSTITUTIONS
          </span>

          <h2>
            Find the place
            <br />
            <span>where you belong.</span>
          </h2>

          <p>
            Explore institutions and discover the right
            environment for your academic journey.
          </p>

        </div>

        {/* CAROUSEL */}

        <div className="preferred-carousel">

          {preferredColleges.map((college, index) => {

            const position =
              (index - activeCollege + preferredColleges.length) %
              preferredColleges.length;

            const positionClass =
              position === 0
                ? "carousel-center"
                : position === 1
                ? "carousel-right"
                : "carousel-left";

            return (

              <article
                className={`preferred-card ${positionClass}`}
                key={college.id}
              >

                {/* FULL CAMPUS IMAGE */}

                <img
                  src={college.image}
                  alt={`${college.name} campus`}
                  className="preferred-card-image"
                  loading="lazy"
                />

                <div className="preferred-card-overlay"></div>

                {/* CARD BOTTOM CONTENT */}

                <div className="preferred-card-bottom">

                  <Link
                    to={`/courses/${college.id}`}
                    className="preferred-view-button"
                  >
                    View Details
                    <ArrowUpRight size={17} />
                  </Link>

                  <div className="preferred-card-info">

                    <span>{college.location} · {college.state}</span>

                    <h3>{college.name}</h3>

                  </div>

                </div>

              </article>

            );

          })}

        </div>

        {/* CAROUSEL INDICATORS */}

        <div className="carousel-indicators">

          {preferredColleges.map((college, index) => (

            <button
              key={college.id}
              className={
                activeCollege === index
                  ? "indicator-active"
                  : ""
              }
              onClick={() => setActiveCollege(index)}
              aria-label={`Show ${college.name}`}
            />

          ))}

        </div>

        {/* VIEW ALL */}

        <div className="preferred-view-all">

          <Link to="/courses">
            Explore All Colleges
            <ArrowRight size={17} />
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Home;