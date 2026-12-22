import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  ArrowLeft,
  ArrowUpRight,
  GraduationCap,
  CheckCircle2,
  Building2,
  BookOpen,
} from "lucide-react";

import { colleges } from "../data/colleges";
import { WHATSAPP_NUMBER } from "../constants/contact";
import "./CollegeDetails.css";

function CollegeDetails() {
  const { id } = useParams();

  const college = colleges.find(
    (item) => item.id === Number(id)
  );

  const [formData, setFormData] = useState({
    name: "",
    place: "",
    qualification: "",
    course: "",
  });

  const [error, setError] = useState("");

  if (!college) {
    return (
      <main className="college-not-found">
        <h1>College not found</h1>
        <p>The college you are looking for does not exist.</p>

        <Link to="/courses">
          <ArrowLeft size={17} />
          Back to colleges
        </Link>
      </main>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.place.trim() ||
      !formData.qualification ||
      !formData.course
    ) {
      setError("Please complete all the required fields.");
      return;
    }

    const message = `
Hello NEXORA! I am interested in admission.

COLLEGE DETAILS
College: ${college.name}
Location: ${college.location}, ${college.state}

STUDENT DETAILS
Name: ${formData.name.trim()}
Place: ${formData.place.trim()}
Qualification: ${formData.qualification}
Interested Course: ${formData.course}

I would like to know more about the admission process, eligibility and fees.

Thank you.
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.location.href = whatsappURL;
  };

  return (
    <main className="college-details-page">

      {/* BREADCRUMB */}

      <div className="college-breadcrumb">
        <Link to="/courses">
          <ArrowLeft size={16} />
          Back to colleges
        </Link>

        <span>/</span>

        <span>{college.name}</span>
      </div>

      {/* COLLEGE HERO */}

      <section className="college-detail-hero">

        <div className="college-detail-content">

          <span className="section-eyebrow">
            COLLEGE PROFILE
          </span>

          <h1>{college.name}</h1>

          <div className="college-detail-location">
            <MapPin size={17} />
            {college.location}, {college.state}
          </div>

          <p>{college.about}</p>

          <a
            href="#enquiry-form"
            className="college-primary-button"
          >
            Enquire for Admission
            <ArrowUpRight size={17} />
          </a>



        </div>

        <div className="college-detail-image">

          {college.image ? (
            <img
              src={college.image}
              alt={`${college.name} campus`}
            />
          ) : (
            <div className="college-detail-image-placeholder">
              <Building2 size={48} strokeWidth={1} />
              <span>College Campus Photograph</span>
            </div>
          )}

          <div className="college-image-label">
            {college.location}, {college.state}
          </div>

        </div>

      </section>

      {/* WHY CHOOSE THIS COLLEGE */}

      <section className="why-college-section">

        <div className="college-section-heading">
          <span className="section-eyebrow">
            DISCOVER THE INSTITUTION
          </span>

          <h2>
            Why consider
            <br />
            <span>{college.name}?</span>
          </h2>

          <p>
            Explore the academic opportunities and learning
            environment available at this institution.
          </p>
        </div>

        <div className="why-college-grid">

          {college.whyChoose?.length > 0 ? (
            college.whyChoose.map((reason, index) => (
              <div className="why-college-card" key={index}>

                <div className="why-icon">
                  <CheckCircle2 size={21} />
                </div>

                <span className="why-number">
                  0{index + 1}
                </span>

                <p>{reason}</p>

              </div>
            ))
          ) : (
            <p>
              Contact our team to learn more about this institution.
            </p>
          )}

        </div>

      </section>

      {/* AVAILABLE COURSES */}

      <section className="available-courses-section">

        <div className="college-section-heading">

          <span className="section-eyebrow">
            ACADEMIC OPPORTUNITIES
          </span>

          <h2>Explore available courses</h2>

          <p>
            Choose an area of study and let our team help you
            understand the admission options.
          </p>

        </div>

        <div className="available-courses-grid">

          {college.courses?.length > 0 ? (

            college.courses.map((course, index) => (

              <button
                type="button"
                className={`available-course-card ${
                  formData.course === course ? "selected" : ""
                }`}
                key={index}
                onClick={() => {
                  setFormData((previous) => ({
                    ...previous,
                    course,
                  }));

                  document
                    .getElementById("enquiry-form")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    });
                }}
              >

                <div className="available-course-icon">
                  <GraduationCap size={21} />
                </div>

                <span>{course}</span>

                <ArrowUpRight size={16} />

              </button>

            ))

          ) : (

            <div className="courses-not-listed">
              <BookOpen size={28} />

              <h3>Course information available on enquiry</h3>

              <p>
                Contact our admission guidance team to confirm
                the courses currently offered by this institution.
              </p>

            </div>

          )}

        </div>

      </section>

      {/* ENQUIRY FORM */}

      <section className="college-enquiry-section" id="enquiry-form">

        <div className="enquiry-intro">

          <span className="section-eyebrow">
            START YOUR JOURNEY
          </span>

          <h2>
            Your future
            <br />
            starts with a conversation.
          </h2>

          <p>
            Share a few details with us. Our team can help you
            understand the courses, eligibility and admission
            process at {college.name}.
          </p>

          <div className="enquiry-college-info">
            <Building2 size={20} />

            <div>
              <strong>{college.name}</strong>
              <span>
                {college.location}, {college.state}
              </span>
            </div>
          </div>

        </div>

        <div className="enquiry-form-card">

          <div className="enquiry-form-heading">

            <span>ADMISSION ENQUIRY</span>

            <h3>Tell us about yourself.</h3>

            <p>All fields are required.</p>

          </div>

          <form onSubmit={handleSubmit}>

            {/* NAME */}

            <div className="form-group">

              <label htmlFor="student-name">
                Full Name <span>*</span>
              </label>

              <input
                type="text"
                id="student-name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />

            </div>

            {/* PLACE */}

            <div className="form-group">

              <label htmlFor="student-place">
                Your Place <span>*</span>
              </label>

              <input
                type="text"
                id="student-place"
                name="place"
                placeholder="Enter your city or district"
                value={formData.place}
                onChange={handleChange}
                required
              />

            </div>

            {/* QUALIFICATION */}

            <div className="form-group">

              <label htmlFor="student-qualification">
                Highest Qualification <span>*</span>
              </label>

              <select
                id="student-qualification"
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                required
              >

                <option value="" disabled>
                  Select your qualification
                </option>

                <option value="10th">
                  10th
                </option>

                <option value="12th">
                  12th
                </option>

                <option value="Other">
                  Other
                </option>

              </select>

            </div>

            {/* COURSE */}

            <div className="form-group">

              <label htmlFor="student-course">
                Interested Course <span>*</span>
              </label>

              <select
                id="student-course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
              >

                <option value="" disabled>
                  Select a course
                </option>

                {college.courses?.map((course, index) => (
                  <option value={course} key={index}>
                    {course}
                  </option>
                ))}

                <option value="Not sure - Need course guidance">
                  Not sure - Need guidance
                </option>

              </select>

            </div>

            {error && (
              <p className="form-error">
                {error}
              </p>
            )}

            {/* WHATSAPP BUTTON */}

            <button
              type="submit"
              className="whatsapp-submit-button"
            >
              Submit Enquiry on WhatsApp

              <ArrowUpRight size={19} />
            </button>

            <p className="form-disclaimer">
              Your details will be added to a WhatsApp message
              addressed to NEXORA. Nothing is submitted to a
              website database.
            </p>

          </form>

        </div>

      </section>

    </main>
  );
}

export default CollegeDetails;