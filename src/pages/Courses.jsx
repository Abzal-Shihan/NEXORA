import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  ArrowUpRight,
  Search,
} from "lucide-react";

import { colleges } from "../data/colleges";
import { WHATSAPP_LINK } from "../constants/contact";
import "./Courses.css";

function Courses() {
  const [activeLocation, setActiveLocation] = useState("All");
  const [search, setSearch] = useState("");

  const locations = [
    "All",
    "Mangalore",
    "Bangalore",
    "Udupi",
    "Kerala",
  ];

  const filteredColleges = colleges.filter((college) => {
    const matchesLocation =
      activeLocation === "All" ||
      college.location === activeLocation;

    const matchesSearch = college.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesLocation && matchesSearch;
  });

  return (
    <main className="courses-page">

      {/* PAGE HERO */}

      <section className="courses-hero">

        <span className="section-eyebrow">
          EXPLORE YOUR POSSIBILITIES
        </span>

        <h1>
          Find your college.
          <br />
          <span>Shape your future.</span>
        </h1>

        <p>
          Explore institutions across Kerala and Karnataka
          and discover the right place for your education.
        </p>

      </section>

      {/* COLLEGE DIRECTORY */}

      <section className="college-directory">

        <div className="directory-heading">

          <div>
            <span className="section-eyebrow">
              COLLEGE DIRECTORY
            </span>

            <h2>Explore institutions</h2>
          </div>

          <span className="college-count">
            {filteredColleges.length} Institutions
          </span>

        </div>

        {/* FILTERS */}

        <div className="directory-controls">

          <div className="location-filters">

            {locations.map((location) => (

              <button
                key={location}
                className={
                  activeLocation === location
                    ? "filter-active"
                    : ""
                }
                onClick={() => setActiveLocation(location)}
              >
                {location}
              </button>

            ))}

          </div>

          <div className="college-search">

            <Search size={17} />

            <input
              type="text"
              placeholder="Search colleges..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        </div>

        {/* COLLEGE CARDS */}

        <div className="directory-grid">

          {filteredColleges.map((college) => (

            <article
              className="directory-card"
              key={college.id}
            >

              <div className="directory-image">

                {/* CAMPUS IMAGE */}

                {college.image &&
                college.image !== "DIRECT_IMAGE_URL" ? (

                  <img
                    src={college.image}
                    alt={`${college.name} campus`}
                    loading="lazy"
                  />

                ) : (

                  <div className="directory-image-placeholder">
                    <GraduationPlaceholder />
                  </div>

                )}

                {/* IMAGE OVERLAY */}

                <div className="directory-image-overlay"></div>

                {/* TOP CONTENT */}

                <div className="directory-card-top">

                  <div className="directory-card-title">

                    <span className="directory-location">
                      <MapPin size={13} />
                      {college.location === college.state
                        ? college.location
                        : `${college.location}, ${college.state}`}
                    </span>

                    <h3>{college.name}</h3>

                  </div>

                  <Link
                    to={`/courses/${college.id}`}
                    className="college-view-details"
                  >
                    View Details
                    <ArrowUpRight size={17} />
                  </Link>

                </div>

              </div>

            </article>

          ))}

          {/* NO RESULTS */}

          {filteredColleges.length === 0 && (

            <div className="no-colleges">
              <h3>No colleges found</h3>
              <p>Try searching with another college name.</p>
            </div>

          )}

        </div>

      </section>

      {/* BOTTOM CTA */}

      <section className="courses-cta">

        <span>NEED HELP CHOOSING?</span>

        <h2>
          Your next chapter
          <br />
          starts with a conversation.
        </h2>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
        >
          Talk to our team
          <ArrowUpRight size={17} />
        </a>

      </section>

    </main>
  );
}

function GraduationPlaceholder() {
  return (
    <div className="image-placeholder-content">
      <span>NEXORA</span>
      <p>Campus photograph</p>
    </div>
  );
}

export default Courses;