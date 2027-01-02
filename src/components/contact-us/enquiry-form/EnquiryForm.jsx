"use client";

import React, { useState } from "react";
import styles from "@/src/components/contact-us/way-to-connect/WayToConnect.module.css";
import { FaCheck } from "react-icons/fa";
import { useContactEnquiryMutation } from "@/src/redux/api/contactApi";
import { useToast } from "@/src/custom-hooks/toast/ToastProvider";

const TREATMENTS = [
  { value: "Knee Replacement", label: "Orthopaedics – Knee Replacement" },
  { value: "Eye Care", label: "Ophthalmology – Eye Care" },
  { value: "Advanced Dental Care", label: "Dentistry – Advanced Dental Care" },
];

export const EnquiryFormContent = ({
  className = "",
  defaultTreatment = "",
}) => {
  const [contactEnquiry, { isLoading }] = useContactEnquiryMutation();
  const { showToast } = useToast();

  const initialTreatment =
    TREATMENTS.find(
      (t) => t.value === defaultTreatment || t.label === defaultTreatment,
    )?.value ?? "";

  const [selectedTreatment, setSelectedTreatment] = useState(initialTreatment);
  const [otherTreatment, setOtherTreatment] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLoading) return;

    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form));

    if (selectedTreatment === "Other") {
      body.treatment_of_interest = otherTreatment;
    }

    try {
      const response = await contactEnquiry(body).unwrap();

      form.reset();
      setSelectedTreatment("");
      setOtherTreatment("");

      showToast(
        response?.message ||
          "Thank you. Your enquiry has been sent and our team will be in touch.",
        "success",
      );
    } catch (error) {
      const fieldErrors = Object.values(error?.data?.errors ?? {}).flat();

      showToast(
        fieldErrors.join(" ") ||
          error?.data?.message ||
          "Sorry, your enquiry could not be sent. Please try again or email info@amrrutmed.com.",
        "error",
      );
    }
  };

  return (
    <form
      className={`${styles.aboutPageWhoContent} ${styles.contactForm} ${className}`}
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
    >
      <span className="section-title align-self-start whoAnim">
        <span></span> SEND US YOUR ENQUIRY
      </span>

      <h2 className="div-title whoAnim" id="contact-form-title">
        Tell Us How We Can Help.
      </h2>

      <p className="p-content whoAnim">
        Share a few details about your requirements, and our team will get in
        touch to discuss the next steps.
      </p>

      <div className="row g-3 whoAnim">
        <div className="col-12 col-md-6">
          <label htmlFor="full-name" className="form-label">
            Full Name
          </label>
          <input
            type="text"
            className="form-control"
            id="full-name"
            name="full_name"
            autoComplete="name"
            required
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            autoComplete="email"
            required
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="phone" className="form-label">
            Contact Number
          </label>
          <input
            type="tel"
            className="form-control"
            id="phone"
            name="contact_number"
            autoComplete="tel"
            maxLength={10}
            pattern="[0-9]{10}"
            inputMode="numeric"
            onInput={(e) => {
              e.target.value = e.target.value
                .replace(/[^0-9]/g, "")
                .slice(0, 10);
            }}
            required
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="country" className="form-label">
            Country of Residence
          </label>
          <input
            type="text"
            className="form-control"
            id="country"
            name="country_of_residence"
            autoComplete="country-name"
            required
          />
        </div>

        <div className="col-12">
          <label htmlFor="treatment" className="form-label">
            Treatment of Interest
          </label>

          <select
            className="form-select"
            id="treatment"
            name="treatment_of_interest"
            value={selectedTreatment}
            onChange={(e) => {
              setSelectedTreatment(e.target.value);
              setOtherTreatment("");
            }}
            required
          >
            <option value="" disabled>
              Select a treatment
            </option>

            {TREATMENTS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}

            <option value="Other">Other</option>
          </select>

          {selectedTreatment === "Other" && (
            <input
              type="text"
              className="form-control mt-2"
              id="other-treatment"
              name="other_treatment"
              placeholder="Please specify your treatment"
              value={otherTreatment}
              onChange={(e) => setOtherTreatment(e.target.value)}
              required
            />
          )}
        </div>

        <div className="col-12">
          <label htmlFor="message" className="form-label">
            Your Message
          </label>
          <textarea
            className="form-control"
            id="message"
            name="message"
            rows="5"
          />
        </div>

        <div className="col-12">
          <button type="submit" className="commonBtn" disabled={isLoading}>
            {isLoading ? "Sending..." : "Send My Enquiry"}
          </button>
        </div>
      </div>

      <p className="small-text contact-form-note whoAnim">
        Your enquiry will help us understand your requirements and guide you
        towards the appropriate next steps.
      </p>
    </form>
  );
};

const EnquiryForm = () => {
  return (
    <section
      className={`${styles.contactPageSection} ${styles.isTinted}`}
      id="enquiry"
      aria-labelledby="contact-form-title"
    >
      <div className="container">
        <div className="row g-4 align-items-stretch">
          <div className="col-12 col-lg-5">
            <aside
              className={`${styles.aboutPageWhoHeading}`}
              aria-labelledby="contact-why-title"
            >
              <span className="section-title whoAnim">
                <span></span> WHY START WITH AMRRUT MEDI?
              </span>

              <h2 className="title whoAnim" id="contact-why-title">
                Support from the First Enquiry to the Return Journey.
              </h2>

              <ul className={`${styles.contactList} whoAnim`}>
                <li>
                  <FaCheck />
                  <span>
                    Focused access to three specialist healthcare areas.
                  </span>
                </li>

                <li>
                  <FaCheck />
                  <span>Connections with the Mumbai clinical panel.</span>
                </li>

                <li>
                  <FaCheck />
                  <span>Personal assistance for UK patients.</span>
                </li>

                <li>
                  <FaCheck />
                  <span>
                    Coordinated support throughout the medical travel journey.
                  </span>
                </li>

                <li>
                  <FaCheck />
                  <span>
                    Clear communication from initial enquiry to return journey.
                  </span>
                </li>
              </ul>
            </aside>
          </div>

          <div className="col-12 col-lg-7">
            <EnquiryFormContent />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnquiryForm;
