import React from "react";
import Link from "next/link";
import styles from "./PatientCare.module.css";

const PatientCare = ({ homeData = {} }) => {
  const { patient_care = {} } = homeData;

  return (
    <section className={styles.patientCareSection}>
      <div
        className={`${styles.backgroundImage} patientCareBg`}
        style={
          patient_care?.background_image_url
            ? {
                backgroundImage: `url("${patient_care.background_image_url}")`,
              }
            : undefined
        }
      />
      <div className={styles.overlay}></div>
      <div className="container">
        <div className={`${styles.content} patientCareContent`}>
          <span className="section-title">
            <span></span>
            {patient_care?.tag}
          </span>
          <h2 className="title titleAnim">{patient_care?.title}</h2>

          {patient_care?.button_link && (
            <Link href={patient_care.button_link} className="commonBtn">
              {patient_care?.button_text}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default PatientCare;
