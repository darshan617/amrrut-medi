import React from "react";
import { FaShieldAlt, FaPlane, FaUserMd } from "react-icons/fa";

import styles from "./SupportServices.module.css";

const iconMap = {
  FaShieldAlt,
  FaPlane,
  FaUserMd,
};

const SupportServices = ({ homeData = {} }) => {
  const { support_services = [] } = homeData;

  return (
    <section className={styles.supportSection}>
      <div className="container">
        <div className="grid d-flex justify-content-between supportGrid">
          {support_services?.map((service, index) => {
            const Icon = iconMap[service?.icon];

            return (
              <div className={`${styles.supportItem} supportItem`} key={index}>
                <div className={`${styles.supportIcon} supportIcon`}>
                  {Icon && <Icon aria-hidden="true" />}
                </div>

                <h3 className="div-text">{service?.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default SupportServices;
