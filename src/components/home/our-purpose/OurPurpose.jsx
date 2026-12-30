import React from "react";
import { FaUsers, FaConciergeBell, FaReceipt } from "react-icons/fa";
import styles from "./OurPurpose.module.css";

const iconMap = {
  FaUsers,
  FaConciergeBell,
  FaReceipt,
};

const OurPurpose = ({ homeData = {} }) => {
  const { our_purpose = {} } = homeData;
  const { items = [] } = our_purpose;

  const titleLines = our_purpose?.title?.split("↵") || [];

  return (
    <section className={styles.purposeSection} id="our-purpose">
      <div className="container">
        <div className={styles.purposeHeader}>
          <span className="section-title contentAnim">
            <span></span>
            {our_purpose?.tag}
          </span>

          <h2 className="title contentAnim">
            {titleLines[0]}
            {titleLines.length > 1 && (
              <>
                <br />
                <span className="contentAnim">{titleLines[1]}</span>
              </>
            )}
          </h2>
        </div>

        <div className="row g-0">
          {items.map((item, index) => {
            const Icon = iconMap[item?.icon];

            return (
              <div className="col-lg-4 col-md-4 col-12" key={index}>
                <div className={styles.purposeCard}>
                  <div className={styles.purposeIcon}>
                    {Icon && (
                      <Icon
                        aria-hidden="true"
                        className={
                          item?.icon === "FaReceipt" ? "icon-size" : ""
                        }
                      />
                    )}
                  </div>

                  <h3 className="contentAnim">{item?.title}</h3>

                  <p className="contentAnim">{item?.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurPurpose;
