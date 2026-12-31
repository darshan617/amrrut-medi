"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "./ClinicalPanel.module.css";

const ClinicalPanel = ({ homeData = {} }) => {
  const { doctors = [] } = homeData || {};

  return (
    <section className={styles.clinicalSection} id="clinical-panel">
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className="section-title clinicalAnim" data-intro>
            <span></span>
            Our Medical Specialities
          </span>

          <h2 className="title clinicalAnim">
            Meet The Amrrut Medi Mumbai Clinical Panel
          </h2>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
          }}
          style={{ paddingBottom: 48 }}
        >
          {doctors?.map((doctor, index) => (
            <SwiperSlide key={doctor?.id || index} style={{ height: "auto" }}>
              <article className={`${styles.doctorCard} h-100`}>
                <Link href={`/specialists/${doctor?.slug}`} className="d-block">
                  <div className={styles.doctorImage}>
                    {doctor?.image_url && (
                      <Image
                        src={doctor.image_url}
                        alt={doctor?.name || "Doctor"}
                        fill
                        unoptimized
                        className={styles.image}
                      />
                    )}
                  </div>

                  <div className={styles.doctorInfo}>
                    <span className="small-text">{doctor?.credentials}</span>

                    <h3 className="div-sub-title">{doctor?.name}</h3>

                    <p className={`small-text ${styles.speciality}`}>
                      {doctor?.subtitle}
                    </p>

                    <div className={styles.cardDivider}></div>

                    <div className={styles.experience}>
                      <span className={styles.experienceIcon}></span>
                      <span>{doctor?.highlight}</span>
                    </div>
                  </div>
                </Link>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ClinicalPanel;
