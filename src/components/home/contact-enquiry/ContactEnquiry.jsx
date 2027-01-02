import { useState } from "react";
import Image from "next/image";
import styles from "./ContactEnquiry.module.css";
import contactImage from "@/src/assets/images/contact-doctor.png";
import { useContactEnquiryMutation } from "@/src/redux/api/contactApi";
import { useGetTreatmentsQuery } from "@/src/redux/api/treatmentApi";
import { useToast } from "@/src/custom-hooks/toast/ToastProvider";

const countries = [
  {
    code: "IN",
    name: "India",
    dialCode: "+91",
    flag: "https://flagcdn.com/w40/in.png",
  },
  {
    code: "GB",
    name: "United Kingdom",
    dialCode: "+44",
    flag: "https://flagcdn.com/w40/gb.png",
  },
  {
    code: "US",
    name: "United States",
    dialCode: "+1",
    flag: "https://flagcdn.com/w40/us.png",
  },
  {
    code: "CA",
    name: "Canada",
    dialCode: "+1",
    flag: "https://flagcdn.com/w40/ca.png",
  },
  {
    code: "AU",
    name: "Australia",
    dialCode: "+61",
    flag: "https://flagcdn.com/w40/au.png",
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    dialCode: "+971",
    flag: "https://flagcdn.com/w40/ae.png",
  },
  {
    code: "SG",
    name: "Singapore",
    dialCode: "+65",
    flag: "https://flagcdn.com/w40/sg.png",
  },
  {
    code: "MY",
    name: "Malaysia",
    dialCode: "+60",
    flag: "https://flagcdn.com/w40/my.png",
  },
  {
    code: "DE",
    name: "Germany",
    dialCode: "+49",
    flag: "https://flagcdn.com/w40/de.png",
  },
  {
    code: "FR",
    name: "France",
    dialCode: "+33",
    flag: "https://flagcdn.com/w40/fr.png",
  },
];

export default function ContactEnquiry() {
  const [formData, setFormData] = useState({
    full_name: "",
    contact_number: "",
    treatment_of_interest: "",
    other_treatment: "",
    email: "",
    message: "",
    consent: false,
  });

  const [selectedCountry, setSelectedCountry] = useState("IN");

  const [contactEnquiry, { isLoading: isSubmitting }] =
    useContactEnquiryMutation();

  const {
    data: treatmentsData,
    isLoading: isTreatmentsLoading,
    isError,
  } = useGetTreatmentsQuery();

  const { showToast } = useToast();

  const treatments = Array.isArray(treatmentsData?.data)
    ? treatmentsData.data
    : [];

  const currentCountry =
    countries.find((country) => country.code === selectedCountry) ||
    countries[0];

  const handleCountryChange = (e) => {
    setSelectedCountry(e.target.value);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const body = {
      full_name: formData.full_name,
      email: formData.email,
      contact_number: `${currentCountry.dialCode} ${formData.contact_number}`,
      country_of_residence: currentCountry.name,
      treatment_of_interest:
        formData.treatment_of_interest === "Other"
          ? formData.other_treatment
          : formData.treatment_of_interest,
      message: formData.message,
    };

    try {
      const response = await contactEnquiry(body).unwrap();

      setFormData({
        full_name: "",
        contact_number: "",
        treatment_of_interest: "",
        other_treatment: "",
        email: "",
        message: "",
        consent: false,
      });

      setSelectedCountry("IN");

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
    <section className={styles.enquirySection} id="contact">
      <div className="container-fluid">
        <div className={styles.enquiryCard}>
          <div className={styles.formContent}>
            <span className="section-title" data-intro>
              <span></span> Here when you need clarity
            </span>

            <h2 className="title">
              Your Journey To Specialist Care Starts Here.
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-lg-6">
                  <div className="mb-3">
                    <input
                      type="text"
                      name="full_name"
                      className={styles.formControl}
                      placeholder="Your Name"
                      value={formData.full_name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <select
                      name="treatment_of_interest"
                      className={styles.formControl}
                      value={formData.treatment_of_interest}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        {isTreatmentsLoading
                          ? "Loading treatments..."
                          : "Select a treatment"}
                      </option>

                      {treatments.map((treatment) => (
                        <option
                          key={treatment.id || treatment.slug || treatment.name}
                          value={treatment.name}
                        >
                          {treatment.name}
                        </option>
                      ))}

                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {formData.treatment_of_interest === "Other" && (
                    <div className="mb-3">
                      <input
                        type="text"
                        name="other_treatment"
                        className={styles.formControl}
                        placeholder="Enter Treatment Name"
                        value={formData.other_treatment}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  )}

                  {isError && (
                    <p role="alert" className={styles.formError}>
                      Treatment options could not be loaded. You can still
                      submit a general enquiry.
                    </p>
                  )}

                  <div className="mb-3">
                    <input
                      type="email"
                      name="email"
                      className={styles.formControl}
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="mb-3">
                    <div className={styles.phoneField}>
                      <div className={styles.countryCode}>
                        <select
                          value={selectedCountry}
                          onChange={handleCountryChange}
                          aria-label="Select country"
                        >
                          {countries.map((country) => (
                            <option key={country.code} value={country.code}>
                              {country.dialCode}
                            </option>
                          ))}
                        </select>

                        <img
                          src={currentCountry.flag}
                          alt=""
                          className={styles.countryFlag}
                        />

                        <span>{currentCountry.dialCode}</span>
                      </div>

                      <input
                        type="tel"
                        name="contact_number"
                        placeholder="Mobile Number"
                        value={formData.contact_number}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            contact_number: e.target.value
                              .replace(/[^0-9]/g, "")
                              .slice(0, 10),
                          })
                        }
                        maxLength={10}
                        pattern="[0-9]{10}"
                        inputMode="numeric"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <textarea
                      name="message"
                      className={`${styles.formControl} ${styles.messageField}`}
                      placeholder="How can we help you?"
                      value={formData.message}
                      onChange={handleChange}
                      rows="3"
                    ></textarea>
                  </div>
                </div>
              </div>

              <label className={styles.consentLabel}>
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  required
                />

                <span>
                  I agree to be contacted by the Amrrut Medi team regarding my
                  enquiry.
                </span>
              </label>

              <div className={styles.buttonGroup}>
                <button
                  type="submit"
                  className="commonBtn"
                  disabled={isSubmitting || !formData.consent}
                >
                  {isSubmitting ? "Sending..." : "Contact Our Team"}
                </button>
              </div>
            </form>
          </div>

          <div className={styles.doctorPanel}>
            <div className={styles.doctorBackground}></div>

            <Image
              src={contactImage}
              alt="Amrrut Medi Doctor"
              className={styles.doctorImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
