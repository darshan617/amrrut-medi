"use client";

import { useState } from "react";
import Link from "next/link";
import { FaBone, FaEye, FaTooth } from "react-icons/fa6";
import styles from "@/src/components/treatments/Treatments.module.css";
import { useGetTreatmentsQuery } from "@/src/redux/api/treatmentApi";

const treatmentIcons = {
  "knee-replacement": FaBone,
  "eye-care": FaEye,
  "advanced-dental-care": FaTooth,
};

export default function Treatments() {
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 3;

  const { data: treatments, isLoading, isError } = useGetTreatmentsQuery();

  const treatmentList = treatments?.data || [];

  const totalPages = Math.ceil(treatmentList.length / perPage);

  const paginatedTreatments = treatmentList.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage,
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    document.getElementById("treatments-list")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      className={`${styles.treatmentSection}`}
      id="treatments-list"
      aria-labelledby="treatments-list-title"
    >
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-12 col-lg-8 text-center">
            <span className="section-title">
              <span></span> OUR THREE SPECIALITIES
            </span>

            <h2 className="title" id="treatments-list-title">
              Your Health Deserves <span>Specialised Attention.</span>
            </h2>

            <p className="p-content">
              Choose a speciality to see what we can help with and how our team
              supports you from the first enquiry to the return journey.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {isLoading ? (
            <p>Loading treatments...</p>
          ) : isError ? (
            <p>Unable to load treatments.</p>
          ) : treatmentList.length === 0 ? (
            <p>No treatments available.</p>
          ) : (
            paginatedTreatments.map((item) => {
              const Icon = treatmentIcons[item.slug];

              return (
                <div className="col-12 col-md-6 col-lg-4" key={item.id}>
                  <article className={`${styles.treatmentCard}`}>
                    <div className={`${styles.treatmentCardMedia} img-zoom`}>
                      <img
                        className="zoom"
                        src={item.image_url}
                        alt={item.name}
                      />
                    </div>

                    <div className={`${styles.treatmentCardBody}`}>
                      {Icon && (
                        <span
                          className={`${styles.aboutPageIcon} ${styles.treatmentCardIcon}`}
                          aria-hidden="true"
                        >
                          <Icon />
                        </span>
                      )}

                      <h3 className="div-title">{item.name}</h3>

                      <p className="p-content">{item.short_description}</p>

                      <ul
                        className={`${styles.treatmentTags}`}
                        aria-label="Areas covered"
                      >
                        {item.subcategories?.map((sub) => (
                          <li key={sub.slug}>{sub.name}</li>
                        ))}
                      </ul>

                      <Link
                        href={`/treatment/${item.slug}`}
                        className="commonBtn"
                      >
                        View Treatment Details
                      </Link>
                    </div>
                  </article>
                </div>
              );
            })
          )}
        </div>

        {!isLoading && !isError && totalPages > 1 && (
          <nav aria-label="Treatment pages">
            <ul className={styles.doctorPager}>
              <li>
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Previous
                </button>
              </li>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <li key={page}>
                    <button
                      type="button"
                      className={currentPage === page ? styles.active : ""}
                      aria-current={currentPage === page ? "page" : undefined}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  </li>
                ),
              )}

              <li>
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
