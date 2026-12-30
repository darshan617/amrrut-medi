"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  FaArrowRight,
  FaAward,
  FaBone,
  FaBullseye,
  FaCalendarCheck,
  FaGraduationCap,
  FaLanguage,
  FaQuoteLeft,
  FaStethoscope,
  FaUserDoctor,
  FaUserGroup,
} from "react-icons/fa6";

import doctorPhoto from "@/src/assets/images/doctors/dr-dhananjay-parab.jpg";
import styles from "@/src/components/specialist/specialist-detail/SpecialistDetail.module.css";
import { useGetDoctorDetailMutation } from "@/src/redux/api/doctorApi";
import { useContactEnquiryMutation } from "@/src/redux/api/contactApi";
import { useToast } from "@/src/custom-hooks/toast/ToastProvider";

const RELATED_DOCTORS = [
  {
    name: "Dr. Saumil Sheth",
    role: "Vitreo Retina, Lasik & Cataract Surgeon",
    quals: "MBBS, MS, DNB, FRCS, FICO, DOMS, FCPS",
    href: "#",
  },
  {
    name: "Dr. Saumil Sheth",
    role: "Vitreo Retina, Lasik & Cataract Surgeon",
    quals: "MBBS, MS, DNB, FRCS, FICO, DOMS, FCPS",
    href: "#",
  },
  {
    name: "Dr. Saumil Sheth",
    role: "Vitreo Retina, Lasik & Cataract Surgeon",
    quals: "MBBS, MS, DNB, FRCS, FICO, DOMS, FCPS",
    href: "#",
  },
];

export default function SpecialistDetail() {
  const params = useParams();
  const slug = params?.slug;

  const { showToast } = useToast();

  const [getDoctorDetail, { data: doctorDetail, isLoading, isError }] =
    useGetDoctorDetailMutation();

  useEffect(() => {
    if (slug) {
      getDoctorDetail({ slug, body: { slug } });
    }
  }, [slug, getDoctorDetail]);

  const doctor = doctorDetail?.data;

  const appointmentFormRef = useRef(null);

  useEffect(() => {
    if (!doctor) return;

    if (window.location.hash === "#book-appointment-form") {
      appointmentFormRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [doctor]);

  const [contactEnquiry, { isLoading: isSending }] =
    useContactEnquiryMutation();

  useEffect(() => {}, [slug]);

  const categories = doctor?.categories ?? [];

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form));

    body.doctor = String(slug)
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
      .replace(/^Dr /, "Dr. ");

    try {
      const response = await contactEnquiry(body).unwrap();

      form.reset();

      showToast(
        response?.message ||
          "Thank you. Your appointment request has been sent and our team will be in touch.",
        "success",
      );
    } catch (error) {
      const fieldErrors = Object.values(error?.data?.errors ?? {}).flat();

      showToast(
        fieldErrors.join(" ") ||
          error?.data?.message ||
          "Sorry, your request could not be sent. Please try again or email info@amrrutmed.com.",
        "error",
      );
    }
  };

  if (isLoading) {
    return (
      <section className={styles.doctorProfileSection}>
        <div className="container">
          <p>Loading doctor details...</p>
        </div>
      </section>
    );
  }

  if (isError || !doctor) {
    return (
      <section className={styles.doctorProfileSection}>
        <div className="container">
          <p>Unable to load doctor details.</p>
        </div>
      </section>
    );
  }

  return (
    <section
      className={styles.doctorProfileSection}
      aria-label="Doctor profile"
    >
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <article
              className={`${styles.doctorPanel} ${styles.doctorProfileCard}`}
            >
              <div className="row g-4 align-items-start">
                <div className="col-12 col-sm-auto">
                  <div className={`${styles.doctorAvatar} img-zoom`}>
                    <img
                      className="zoom"
                      src={doctor?.image_url}
                      alt={`Portrait of ${doctor?.title}`}
                    />
                  </div>
                </div>

                <div className="col-12 col-sm">
                  <h1 className="title" id="doctor-name">
                    {doctor?.title}
                  </h1>

                  <p className={styles.doctorProfileRole}>{doctor?.subtitle}</p>

                  <p className={`p-content ${styles.doctorProfileMeta}`}>
                    {doctor?.heading_4}
                  </p>

                  <p className={`p-content ${styles.doctorProfileIntro}`}>
                    {doctor?.short_description}
                  </p>

                  <ul
                    className={styles.treatmentTags}
                    aria-label="Sub Speciality"
                  >
                    {doctor?.tags?.map((tag, index) => (
                      <li key={index}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={styles.doctorProfileFoot}>
                <p className="p-content mb-0">
                  <FaLanguage aria-hidden="true" /> {doctor?.languages}
                </p>

                <Link href="#book-appointment-form" className="commonBtn">
                  Book Appointment
                </Link>
              </div>
            </article>

            {/* Tabs */}
            <ul
              className={`nav nav-pills ${styles.doctorTabs}`}
              id="doctor-tabs"
              role="tablist"
            >
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active"
                  id="tab-overview"
                  data-bs-toggle="pill"
                  data-bs-target="#pane-overview"
                  type="button"
                  role="tab"
                  aria-controls="pane-overview"
                  aria-selected="true"
                >
                  Overview
                </button>
              </li>

              <li className="nav-item" role="presentation">
                <button
                  className="nav-link"
                  id="tab-expertise"
                  data-bs-toggle="pill"
                  data-bs-target="#pane-expertise"
                  type="button"
                  role="tab"
                  aria-controls="pane-expertise"
                  aria-selected="false"
                >
                  Procedures &amp; Interests
                </button>
              </li>

              <li className="nav-item" role="presentation">
                <button
                  className="nav-link"
                  id="tab-training"
                  data-bs-toggle="pill"
                  data-bs-target="#pane-training"
                  type="button"
                  role="tab"
                  aria-controls="pane-training"
                  aria-selected="false"
                >
                  Education &amp; Experience
                </button>
              </li>
            </ul>

            <div className="tab-content">
              {/* Overview */}
              <div
                className="tab-pane fade show active"
                id="pane-overview"
                role="tabpanel"
                aria-labelledby="tab-overview"
                tabIndex={0}
              >
                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-about-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaUserDoctor />
                    </span>

                    <h2 className="div-title" id="doctor-about-title">
                      About
                    </h2>
                  </div>

                  <div
                    className="p-content"
                    dangerouslySetInnerHTML={{
                      __html: doctor?.about || "",
                    }}
                  />
                </section>

                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-mantra-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaQuoteLeft />
                    </span>

                    <h2 className="div-title" id="doctor-mantra-title">
                      Mantra
                    </h2>
                  </div>

                  <blockquote className={`${styles.doctorQuote} mb-0`}>
                    <div
                      dangerouslySetInnerHTML={{
                        __html: doctor?.mantra || "",
                      }}
                    />
                  </blockquote>
                </section>

                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-services-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaStethoscope />
                    </span>

                    <h2 className="div-title" id="doctor-services-title">
                      Services Offered
                    </h2>
                  </div>

                  <div className="row g-0">
                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        {doctor?.services_offered
                          ?.slice(
                            0,
                            Math.ceil(doctor?.services_offered?.length / 2),
                          )
                          ?.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                      </ul>
                    </div>

                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        {doctor?.services_offered
                          ?.slice(
                            Math.ceil(doctor?.services_offered?.length / 2),
                          )
                          ?.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                      </ul>
                    </div>
                  </div>
                </section>
              </div>

              {/* Procedures & areas of interest */}
              <div
                className="tab-pane fade"
                id="pane-expertise"
                role="tabpanel"
                aria-labelledby="tab-expertise"
                tabIndex={0}
              >
                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-procedures-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaBone />
                    </span>

                    <h2 className="div-title" id="doctor-procedures-title">
                      Procedures Performed
                    </h2>
                  </div>

                  <div className="row g-0">
                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        {doctor?.procedures_performed
                          ?.slice(
                            0,
                            Math.ceil(doctor?.procedures_performed?.length / 2),
                          )
                          ?.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                      </ul>
                    </div>

                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        {doctor?.procedures_performed
                          ?.slice(
                            Math.ceil(doctor?.procedures_performed?.length / 2),
                          )
                          ?.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                      </ul>
                    </div>
                  </div>
                </section>

                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-interest-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaBullseye />
                    </span>

                    <h2 className="div-title" id="doctor-interest-title">
                      Areas of Interest
                    </h2>
                  </div>

                  <div className="row g-0">
                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        {doctor?.areas_of_interest
                          ?.slice(
                            0,
                            Math.ceil(doctor?.areas_of_interest?.length / 2),
                          )
                          ?.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                      </ul>
                    </div>

                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        {doctor?.areas_of_interest
                          ?.slice(
                            Math.ceil(doctor?.areas_of_interest?.length / 2),
                          )
                          ?.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                      </ul>
                    </div>
                  </div>
                </section>
              </div>

              {/* Education & experience */}
              <div
                className="tab-pane fade"
                id="pane-training"
                role="tabpanel"
                aria-labelledby="tab-training"
                tabIndex={0}
              >
                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-education-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaGraduationCap />
                    </span>

                    <h2 className="div-title" id="doctor-education-title">
                      Education and Training
                    </h2>
                  </div>

                  <ol className={styles.doctorTimeline}>
                    {doctor?.education_training
                      ?.filter((item) => item?.title || item?.subtitle)
                      ?.map((item, index) => (
                        <li key={index}>
                          <strong>{item?.title}</strong>
                          <span>{item?.subtitle}</span>
                        </li>
                      ))}
                  </ol>

                  <h3 className={`div-sub-title ${styles.doctorPanelSubhead}`}>
                    Advanced Training:
                  </h3>

                  <ul className={styles.doctorList}>
                    {doctor?.advanced_training?.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-highlights-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaAward />
                    </span>

                    <h2 className="div-title" id="doctor-highlights-title">
                      Clinical Experience &amp; Surgical Highlights
                    </h2>
                  </div>

                  <ul className={styles.doctorList}>
                    {doctor?.clinical_highlights?.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>

                  <h3
                    className={`div-sub-title ${styles.doctorPanelSubhead} mt-3`}
                  >
                    Experienced in managing:
                  </h3>

                  <ul className={styles.doctorList}>
                    {doctor?.experienced_in_managing?.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            {/* Enquiry */}
            <form
              ref={appointmentFormRef}
              className={`${styles.doctorPanel} ${styles.contactForm} ${styles.doctorEnquiry} mb-3`}
              id="book-appointment-form"
              onSubmit={handleSubmit}
              aria-labelledby="doctor-form-title"
            >
              <div className={styles.doctorPanelHead}>
                <span className={styles.aboutPageIcon} aria-hidden="true">
                  <FaCalendarCheck />
                </span>

                <h2 className="div-title" id="doctor-form-title">
                  Book Appointment
                </h2>
              </div>

              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label htmlFor="patient-name" className="form-label">
                    Patient Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="patient-name"
                    name="full_name"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="patient-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="patient-email"
                    name="email"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="patient-phone" className="form-label">
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    className="form-control"
                    id="patient-phone"
                    name="contact_number"
                    autoComplete="tel"
                    required
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="patient-country" className="form-label">
                    Country of Residence
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="patient-country"
                    name="country_of_residence"
                    autoComplete="country-name"
                    required
                  />
                </div>

                <div className="col-12">
                  <label htmlFor="patient-treatment" className="form-label">
                    Service
                  </label>
                  <select
                    className="form-select"
                    id="patient-treatment"
                    name="treatment_of_interest"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {categories
                      .flatMap((category) => category.subcategories ?? [])
                      .map((sub) => (
                        <option key={sub.slug} value={sub.name}>
                          {sub.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="col-12">
                  <label htmlFor="patient-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    className="form-control"
                    id="patient-message"
                    name="message"
                    rows={5}
                  />
                </div>

                <div className="col-12">
                  <button
                    type="submit"
                    className="commonBtn"
                    disabled={isSending}
                  >
                    {isSending ? "Sending..." : "Submit Enquiry"}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="col-12 col-lg-4">
            <div className={styles.doctorSidebar}>
              <aside
                className={`${styles.doctorPanel} mb-3`}
                aria-labelledby="doctor-more-title"
              >
                <div className={styles.doctorPanelHead}>
                  <span className={styles.aboutPageIcon} aria-hidden="true">
                    <FaUserGroup />
                  </span>

                  <h2 className="div-title" id="doctor-more-title">
                    More Professionals
                  </h2>
                </div>

                {RELATED_DOCTORS.map((doc, index) => (
                  <div className={styles.doctorRelatedCard} key={index}>
                    <div className={styles.doctorSideItem}>
                      <div className={`${styles.doctorSidePhoto} img-zoom`}>
                        <img
                          className="zoom"
                          src={doctorPhoto?.src}
                          alt={`Portrait of ${doc.name}`}
                        />
                      </div>

                      <div>
                        <h3 className="div-sub-title">{doc?.name}</h3>
                        <p className="small-text mb-0">{doc?.role}</p>
                      </div>
                    </div>

                    <p className={`small-text ${styles.doctorSideQuals}`}>
                      {doc?.quals}
                    </p>

                    <Link href={doc?.href} className={styles.doctorViewLink}>
                      <span>View Details</span>
                      <FaArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
