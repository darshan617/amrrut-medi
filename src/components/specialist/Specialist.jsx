"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FaBriefcaseMedical, FaSliders, FaUserDoctor } from "react-icons/fa6";
import styles from "@/src/components/specialist/Specialist.module.css";
import doctorPhoto from "@/src/assets/images/doctors/dr-dhananjay-parab.jpg";
import {
  useGetDoctorsQuery,
  useGetFilteredDoctorsQuery,
} from "@/src/redux/api/doctorApi";

const initialFormData = {
  search: "",
  country: "",
  slug: [],
  experience_min: "0",
  education: "",
  language: "",
};

const getExperience = (doc) => {
  const value = doc?.heading_4?.match(/\d+/)?.[0];

  return value ? parseInt(value, 10) : -1;
};

export default function DoctorListing() {
  const [formData, setFormData] = useState(initialFormData);
  const [doctorParams, setDoctorParams] = useState(undefined);
  const [perPage, setPerPage] = useState(10);
  const [sortBy, setSortBy] = useState("recommended");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const {
    data: doctors,
    isLoading,
    isFetching: isApplyingFilters,
    isError,
  } = useGetDoctorsQuery(doctorParams);

  const { data: filterResponse } = useGetFilteredDoctorsQuery();

  const filters =
    filterResponse?.filters ||
    filterResponse?.data?.filters ||
    doctors?.filters ||
    doctors?.data?.filters ||
    filterResponse?.data ||
    {};

  const categories = filters?.categories || [];
  const countries = filters?.countries || [];
  const experienceOptions = filters?.experience_options || [];
  const educationOptions = filters?.educations || [];
  const languageOptions = filters?.languages || [];
  const sortOptions = filters?.sort_options || [];
  const perPageOptions = filters?.per_page_options || [10, 20, 50];

  const displayedDoctors = useMemo(() => {
    const list = Array.isArray(doctors?.data)
      ? doctors.data
      : doctors?.data?.doctors || doctors?.data?.data || [];

    return list.filter((doc) => doc?.is_active);
  }, [doctors?.data]);

  const sortedDoctors = useMemo(() => {
    if (sortBy === "name_asc") {
      return [...displayedDoctors].sort((a, b) =>
        (a?.title || "").localeCompare(b?.title || ""),
      );
    }

    if (sortBy === "experience") {
      return [...displayedDoctors].sort(
        (a, b) => getExperience(b) - getExperience(a),
      );
    }

    return displayedDoctors;
  }, [displayedDoctors, sortBy]);

  const totalPages = Math.max(1, Math.ceil(sortedDoctors.length / perPage));
  const activePage = Math.min(currentPage, totalPages);

  const paginatedDoctors = sortedDoctors.slice(
    (activePage - 1) * perPage,
    activePage * perPage,
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCategoryChange = (e) => {
    const { value, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      slug: checked
        ? [...prev.slug, value]
        : prev.slug.filter((slug) => slug !== value),
    }));
  };

  const handlePerPageChange = (e) => {
    const value = Number(e.target.value);

    setPerPage(value);
    setCurrentPage(1);

    if (doctorParams) {
      setDoctorParams((prev) => ({
        ...prev,
        per_page: value,
      }));
    }
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const params = {
      search: formData.search.trim(),
      country: formData.country,
      slug: formData.slug.join(","),
      experience_min: Number(formData.experience_min),
      education: formData.education,
      language: formData.language,
      per_page: perPage,
    };

    setDoctorParams(
      Object.fromEntries(
        Object.entries(params).filter(
          ([, value]) => value !== "" && value !== 0 && value != null,
        ),
      ),
    );

    setCurrentPage(1);
    setShowFilters(false);
  };

  const handleClear = () => {
    setFormData(initialFormData);
    setDoctorParams(undefined);
    setPerPage(10);
    setSortBy("recommended");
    setCurrentPage(1);
    setShowFilters(false);
  };

  return (
    <section
      className={styles.doctorProfileSection}
      aria-labelledby="listing-title"
    >
      <div className="container">
        {/* B. Hero */}
        <div className={styles.doctorListingHero}>
          <span className="section-title">
            <span></span> FIND THE RIGHT SPECIALIST
          </span>

          <h1 className="title" id="listing-title">
            Find the Right Doctor for Your Care
          </h1>

          <p className="p-content">
            Explore our medical specialists and find the right expertise for
            your healthcare needs.
          </p>
        </div>

        {/* C. Toolbar */}
        <div
          className={`${styles.doctorPanel} ${styles.doctorToolbar} ${styles.contactForm}`}
        >
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <p className={`${styles.doctorCount} mb-0`} aria-live="polite">
              <strong>{sortedDoctors.length}</strong>{" "}
              <span>
                {sortedDoctors.length === 1 ? "doctor found" : "doctors found"}
              </span>
            </p>

            <div className="d-flex flex-wrap align-items-center gap-3">
              <div className="d-flex align-items-center gap-2">
                <label htmlFor="doctor-show" className="form-label mb-0">
                  Show
                </label>

                <select
                  className="form-select"
                  id="doctor-show"
                  value={perPage}
                  onChange={handlePerPageChange}
                >
                  {perPageOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="d-flex align-items-center gap-2">
                <label htmlFor="doctor-sort" className="form-label mb-0">
                  Sort by
                </label>

                <select
                  className="form-select"
                  id="doctor-sort"
                  value={sortBy}
                  onChange={handleSortChange}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* D. Filter sidebar */}
          <div className="col-12 col-lg-4 col-xl-3">
            <button
              className={`${styles.doctorOutlineBtn} ${styles.doctorFilterToggle} d-lg-none`}
              type="button"
              aria-expanded={showFilters}
              aria-controls="doctor-filters"
              onClick={() => setShowFilters((prev) => !prev)}
            >
              <FaSliders aria-hidden="true" /> Filter Doctors
            </button>

            <div
              className={`collapse d-lg-block ${styles.doctorFilterSticky} ${showFilters ? "show" : ""}`}
              id="doctor-filters"
            >
              <form
                className={`${styles.doctorPanel} ${styles.contactForm}`}
                aria-label="Filter doctors"
                onSubmit={handleSubmit}
              >
                <header
                  className={`${styles.doctorPanelHead} justify-content-between`}
                >
                  <h2 className="div-title">
                    <FaSliders aria-hidden="true" /> Filter Doctors
                  </h2>

                  <button
                    type="button"
                    className={styles.doctorClear}
                    onClick={handleClear}
                  >
                    Clear All
                  </button>
                </header>

                <div className={styles.doctorFilterGroup}>
                  <label
                    htmlFor="filter-name"
                    className={styles.doctorFilterLabel}
                  >
                    Search by name
                  </label>

                  <input
                    type="search"
                    className="form-control"
                    id="filter-name"
                    name="search"
                    placeholder="Enter doctor name…"
                    autoComplete="off"
                    value={formData.search}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.doctorFilterGroup}>
                  <label
                    htmlFor="filter-country"
                    className={styles.doctorFilterLabel}
                  >
                    Country
                  </label>

                  <select
                    className="form-select"
                    id="filter-country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                  >
                    <option value="">All countries</option>

                    {countries.map((country, index) => (
                      <option
                        key={country?.id || country?.value || index}
                        value={country?.name || country?.value || country}
                      >
                        {country?.name || country?.label || country}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.doctorFilterGroup}>
                  <h3 className={styles.doctorFilterLabel}>
                    Categories &amp; Treatments
                  </h3>

                  <div
                    className={`accordion ${styles.doctorFilterAccordion}`}
                    id="filter-categories"
                  >
                    {categories.map((cat, index) => {
                      const isOpen = index === 0;

                      const items = cat?.subcategories?.length
                        ? cat.subcategories
                        : [cat];

                      return (
                        <div className="accordion-item" key={cat?.slug}>
                          <h4 className="accordion-header">
                            <button
                              className={
                                isOpen
                                  ? "accordion-button"
                                  : "accordion-button collapsed"
                              }
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target={`#category-${cat?.slug}`}
                              aria-expanded={isOpen}
                              aria-controls={`category-${cat?.slug}`}
                            >
                              {cat?.name}
                            </button>
                          </h4>

                          <div
                            id={`category-${cat?.slug}`}
                            className={
                              isOpen
                                ? "accordion-collapse collapse show"
                                : "accordion-collapse collapse"
                            }
                            data-bs-parent="#filter-categories"
                          >
                            <div className="accordion-body">
                              {items.map((item) => (
                                <div
                                  className="form-check"
                                  key={`${cat?.slug}-${item?.slug}`}
                                >
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    name="slug"
                                    value={item?.slug}
                                    id={`treatment-${cat?.slug}-${item?.slug}`}
                                    checked={formData.slug.includes(item?.slug)}
                                    onChange={handleCategoryChange}
                                  />

                                  <label
                                    className="form-check-label"
                                    htmlFor={`treatment-${cat?.slug}-${item?.slug}`}
                                  >
                                    {item?.name}
                                  </label>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className={styles.doctorFilterGroup}>
                  <label
                    htmlFor="filter-experience"
                    className={styles.doctorFilterLabel}
                  >
                    Experience
                  </label>

                  <select
                    className="form-select"
                    id="filter-experience"
                    name="experience_min"
                    value={formData.experience_min}
                    onChange={handleChange}
                  >
                    <option value="0">Any experience</option>

                    {experienceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  <p className={`small-text ${styles.doctorFilterNote}`}>
                    Doctors whose experience is not stated are hidden when a
                    minimum is chosen.
                  </p>
                </div>

                <div className={styles.doctorFilterGroup}>
                  <label
                    htmlFor="filter-education"
                    className={styles.doctorFilterLabel}
                  >
                    Education
                  </label>

                  <select
                    className="form-select"
                    id="filter-education"
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                  >
                    <option value="">Any education</option>

                    {educationOptions.map((option, index) => (
                      <option key={index} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.doctorFilterGroup}>
                  <label
                    htmlFor="filter-language"
                    className={styles.doctorFilterLabel}
                  >
                    Language
                  </label>

                  <select
                    className="form-select"
                    id="filter-language"
                    name="language"
                    value={formData.language}
                    onChange={handleChange}
                  >
                    <option value="">Any language</option>

                    {languageOptions.map((language, index) => (
                      <option key={index} value={language}>
                        {language}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="commonBtn w-100"
                  disabled={isApplyingFilters}
                >
                  {isApplyingFilters ? "Applying..." : "Apply Filters"}
                </button>
              </form>
            </div>
          </div>

          {/* E. Doctor cards */}
          <div className="col-12 col-lg-8 col-xl-9">
            {isLoading ? (
              <div className="text-center py-5">Loading doctors...</div>
            ) : isError ? (
              <div className="text-center py-5">
                Unable to load doctors. Please try again.
              </div>
            ) : sortedDoctors.length === 0 ? (
              <div className={`${styles.doctorPanel} ${styles.doctorEmpty}`}>
                <span className={styles.aboutPageIcon} aria-hidden="true">
                  <FaUserDoctor />
                </span>

                <h2 className="div-title">No doctors match your filters</h2>

                <p className="p-content">
                  Try a different name, treatment, experience level or
                  education.
                </p>

                <button
                  type="button"
                  className="commonBtn"
                  onClick={handleClear}
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div id="doctor-list">
                {paginatedDoctors.map((doc, index) => (
                  <article
                    className={`${styles.doctorPanel} ${styles.doctorListingCard}`}
                    key={doc?.id || index}
                  >
                    <div className="row g-4 align-items-start">
                      <div className="col-12 col-sm-auto">
                        <div className={`${styles.doctorAvatar} img-zoom`}>
                          <img
                            className="zoom"
                            src={doc?.image_url || doctorPhoto.src}
                            alt={`Portrait of ${doc?.title || "Doctor"}`}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-sm">
                        <h2 className="div-title">
                          <Link href={`/specialists/${doc?.slug || ""}`}>
                            {doc?.title}
                          </Link>
                        </h2>

                        {doc?.subtitle && (
                          <p className={styles.doctorProfileRole}>
                            {doc.subtitle}
                          </p>
                        )}

                        {doc?.designation && (
                          <p
                            className={`p-content ${styles.doctorProfileMeta}`}
                          >
                            {doc.designation}
                          </p>
                        )}

                        {doc?.languages && (
                          <p
                            className={`p-content ${styles.doctorProfileMeta}`}
                          >
                            Languages: {doc.languages}
                          </p>
                        )}

                        {doc?.heading_4 && (
                          <p
                            className={`p-content ${styles.doctorProfileMeta}`}
                          >
                            <FaBriefcaseMedical aria-hidden="true" />{" "}
                            {doc.heading_4}
                          </p>
                        )}

                        {doc?.short_description && (
                          <p
                            className={`p-content ${styles.doctorProfileIntro}`}
                          >
                            {doc.short_description}
                          </p>
                        )}

                        {doc?.tags?.length > 0 && (
                          <ul
                            className={styles.treatmentTags}
                            aria-label="Treatments"
                          >
                            {doc.tags.map((tag, tagIndex) => (
                              <li key={`${tag}-${tagIndex}`}>{tag}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <div className={styles.doctorListingFoot}>
                      <Link
                        href={`/specialists/${doc?.slug || ""}`}
                        className={styles.doctorOutlineBtn}
                      >
                        View Profile
                      </Link>

                      <Link
                        href={`/doctor-details/${doc?.slug || ""}#book-appointment-form`}
                        className="commonBtn"
                      >
                        Book Appointment
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <nav aria-label="Doctor listing pages">
                <ul className={styles.doctorPager}>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <li key={page}>
                        <button
                          type="button"
                          className={page === activePage ? "active" : ""}
                          aria-current={
                            page === activePage ? "page" : undefined
                          }
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </button>
                      </li>
                    ),
                  )}
                </ul>
              </nav>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
