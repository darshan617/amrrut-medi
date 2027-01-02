"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "@/src/components/treatments/Treatments.module.css";
import popupStyles from "@/src/components/custom-popup/CustomPopup.module.css";
import CustomPopup from "@/src/components/custom-popup/CustomPopup";
import { EnquiryFormContent } from "@/src/components/contact-us/enquiry-form/EnquiryForm";
import {
  FaArrowRight,
  FaEnvelope,
  FaHandHoldingHeart,
  FaPhoneAlt,
  FaPlaneDeparture,
} from "react-icons/fa";
import { FaHouseCircleCheck, FaListCheck } from "react-icons/fa6";
import { useTreatmentDetailMutation } from "@/src/redux/api/treatmentApi";

const factIcons = {
  cover: <FaListCheck />,
  travel_support: <FaPlaneDeparture />,
  assistance: <FaHandHoldingHeart />,
  aftercare: <FaHouseCircleCheck />,
};

const journeySteps = [
  {
    title: "Initial Enquiry",
    text: "Tell us what you are looking for and our team will explain the options and next steps.",
  },
  {
    title: "Specialist Review",
    text: "Your details are shared with the Mumbai clinical panel so a suitable specialist can advise.",
  },
  {
    title: "Travel Coordination",
    text: "We help organise arrival arrangements and the key stages of travelling from the UK.",
  },
  {
    title: "Treatment & Care",
    text: "Personal assistance and clear communication while your treatment is coordinated.",
  },
  {
    title: "Return & Next Steps",
    text: "Support with your return journey and the next steps in your care.",
  },
];

const contacts = [
  {
    icon: <FaPhoneAlt />,
    label: "+44 7721 881487",
    href: "tel:+447721881487",
  },
  {
    icon: <FaEnvelope />,
    label: "info@amrrutmed.com",
    href: "mailto:info@amrrutmed.com",
  },
];

export default function TreatmentDetail({ slug }) {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const [
    treatmentDetail,
    { data: treatmentResponse, isUninitialized, isLoading, isError },
  ] = useTreatmentDetailMutation();

  useEffect(() => {
    if (slug) {
      treatmentDetail({ body: { slug }, slug });
    }
  }, [slug, treatmentDetail]);

  const apiTreatment = treatmentResponse?.data;

  const indiaPrice = Number(
    String(apiTreatment?.price_india ?? "").replace(/,/g, ""),
  );

  const ukPrice = Number(
    String(apiTreatment?.price_uk ?? "").replace(/,/g, ""),
  );

  const savingsPercentage =
    ukPrice > 0 && indiaPrice >= 0 && Number.isFinite(indiaPrice)
      ? Math.round(((ukPrice - indiaPrice) / ukPrice) * 100)
      : 0;

  const hasPriceComparison =
    apiTreatment?.price_india != null && apiTreatment?.price_uk != null;

  if (isUninitialized || isLoading) {
    return (
      <div className="container py-5 text-center">
        Loading treatment details...
      </div>
    );
  }

  if (isError || !apiTreatment) {
    return (
      <div className="container py-5 text-center">
        Unable to load treatment details.
      </div>
    );
  }

  return (
    <div className={styles.treatmentPage}>
      <section
        className={`${styles.treatmentHero} position-relative`}
        aria-labelledby="treatment-title"
      >
        <div className="banner-media img-zoom">
          <img
            className="zoom"
            id="treatment-hero-image"
            src={apiTreatment.banner_image_url}
            alt={apiTreatment?.name}
          />
        </div>

        <div className={`${styles.treatmentHeroContent} container`}>
          <div className="row">
            <div className="col-12 col-lg-8">
              <span className="section-title">
                <span></span> TREATMENT DETAILS
              </span>

              <h1 className="title" id="treatment-title">
                {apiTreatment?.name}
              </h1>

              <p>{apiTreatment?.short_description}</p>

              <div className={styles.treatmentActions}>
                <Link href="/contact-us#enquiry" className="commonBtn">
                  Book a Consultation
                </Link>

                <Link
                  href="/treatment"
                  className={`${styles.aboutPageOutline} text-white`}
                >
                  All Treatments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.treatmentFacts}
        aria-label="Treatment at a glance"
      >
        <div className="container">
          <div className={styles.treatmentFactsCard}>
            <div className="row g-3">
              {apiTreatment?.highlights?.map((fact) => (
                <div className="col-6 col-lg-3" key={fact?.label}>
                  <div className={styles.treatmentFact}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      {factIcons[fact?.key] || <FaListCheck />}
                    </span>

                    <div>
                      <small>{fact?.label}</small>
                      <strong>{fact?.value}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.treatmentSection}
        aria-label="Treatment information"
      >
        <div className="container">
          <div className="row g-5">
            <div className="col-12 col-lg-8">
              {/* Overview */}
              <div
                className={styles.treatmentBlock}
                aria-labelledby="treatment-overview-title"
              >
                <span className="section-title">
                  <span></span> OVERVIEW
                </span>

                <h2 className="title" id="treatment-overview-title">
                  {apiTreatment?.title}
                </h2>

                <div
                  className={`${styles.aboutPageMedia} about-page-media img-zoom`}
                >
                  <img
                    className="zoom"
                    id="treatment-overview-image"
                    src={apiTreatment?.image_url}
                    alt={apiTreatment?.name}
                  />
                </div>

                {apiTreatment?.description
                  ?.split(/(?:\r?\n){2,}/)
                  .filter(Boolean)
                  .map((paragraph, index) => (
                    <p className="p-content" key={index}>
                      {paragraph}
                    </p>
                  ))}
              </div>

              {/* Price Comparison */}
              {hasPriceComparison && (
                <div
                  className={`${styles.priceComparison} mb-5`}
                  aria-label="India and UK treatment price comparison"
                >
                  <h2 className={styles.priceComparisonTitle}>
                    Save Up To <span>{savingsPercentage}%</span> on Treatment in
                    India
                  </h2>

                  <div className={styles.priceComparisonGrid}>
                    <div className={styles.indiaPriceCard}>
                      <div className={styles.priceCardHeader}>
                        <h3>India</h3>
                        <span className={styles.bestValue}>Best Value</span>
                      </div>

                      <strong className={styles.indiaPrice}>
                        ₹{apiTreatment?.price_india}
                      </strong>
                    </div>

                    <div className={styles.ukPriceCard}>
                      <div className={styles.priceCardHeader}>
                        <h3>UK</h3>
                      </div>

                      <strong className={styles.ukPrice}>
                        ₹{apiTreatment?.price_uk}
                      </strong>

                      <span className={styles.ukPriceNote}>
                        Same treatment elsewhere
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Services */}
              <div
                className={styles.treatmentBlock}
                aria-labelledby="treatment-help-title"
              >
                <span className="section-title">
                  <span></span> WHAT WE CAN HELP WITH
                </span>

                <h2 className="title" id="treatment-help-title">
                  Treatments &amp; Services.
                </h2>

                <div className="row g-4" id="treatment-help-list">
                  {apiTreatment?.services?.map((service) => (
                    <div className="col-12 col-md-6" key={service.title}>
                      <article
                        className={`${styles.aboutPageSpecialityCard} about-page-card about-page-speciality-card`}
                      >
                        <span
                          className={styles.aboutPageIcon}
                          aria-hidden="true"
                        >
                          <FaListCheck />
                        </span>

                        <h3 className="div-title">{service?.title}</h3>
                        <p className="p-content">{service?.text}</p>
                      </article>
                    </div>
                  ))}
                </div>
              </div>

              {/* Journey */}
              <div
                className={styles.treatmentBlock}
                aria-labelledby="treatment-journey-title"
              >
                <span className="section-title">
                  <span></span> YOUR JOURNEY
                </span>

                <h2 className="title" id="treatment-journey-title">
                  From Enquiry to Return Journey.
                </h2>

                <ol className={styles.treatmentSteps}>
                  {journeySteps.map((step) => (
                    <li key={step?.title}>
                      <h3 className="div-sub-title">{step?.title}</h3>
                      <p className="p-content">{step?.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <aside
                className={styles.treatmentAside}
                aria-labelledby="treatment-aside-title"
              >
                <span className="section-title">
                  <span></span> NEED GUIDANCE?
                </span>

                <h2 className="div-title" id="treatment-aside-title">
                  Speak to Our Team.
                </h2>

                <p className="p-content">
                  Share a few details and we will guide you through the next
                  steps.
                </p>

                <ul className={styles.treatmentAsideContact}>
                  {contacts.map((contact) => (
                    <li key={contact?.href}>
                      <a href={contact?.href}>
                        {contact?.icon}
                        <span>{contact?.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="commonBtn"
                  aria-haspopup="dialog"
                  onClick={() => setIsEnquiryOpen(true)}
                >
                  Send My Enquiry
                </button>

                <h3 className={styles.treatmentAsideHeading}>
                  Other Treatments
                </h3>

                <ul className={styles.treatmentAsideLinks}>
                  {apiTreatment?.other_treatments?.map((item) => (
                    <li key={item?.slug}>
                      <Link href={`/treatment/${item?.slug}`}>
                        <span>{item?.name}</span>
                        <FaArrowRight aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry popup */}
      <CustomPopup
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        wide
      >
        <EnquiryFormContent
          className={popupStyles.enquiryForm}
          defaultTreatment={apiTreatment?.name}
        />
      </CustomPopup>
    </div>
  );
}
