import React, { useEffect } from "react";
import Layout from "../layout/Layout";
import Banner from "./banner/Banner";
import SupportServices from "./support-services/SupportServices";
import PatientCare from "./patient-care/PatientCare";
import OurPurpose from "./our-purpose/OurPurpose";
import MedicalSpecialities from "./medical-specialities/MedicalSpecialities";
import ClinicalPanel from "./clinical-panel/ClinicalPanel";
import UKPatientAcquisition from "./uk-patient-acquisition/UKPatientAcquisition";
import PatientJourney from "./patient-journey/PatientJourney";
import UKMumbaiSupport from "./uk-mumbai-support/UKMumbaiSupport";
import FAQ from "./faq/FAQ";
import ContactEnquiry from "./contact-enquiry/ContactEnquiry";
import HotelPartners from "./hotel-partners/HotelPartners";
import { useGetHomeDataQuery } from "@/src/redux/api/homeApi";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HomeComponents = () => {
  const {
    data: homeData,
    isLoading: isHomeDataLoading,
    isError: isHomeDataError,
  } = useGetHomeDataQuery();

  useEffect(() => {
    if (!isHomeDataLoading && homeData) {
      const refreshFrame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => cancelAnimationFrame(refreshFrame);
    }
  }, [isHomeDataLoading, homeData]);

  return (
    <Layout>
      <Banner homeData={homeData?.data?.banner} />
      <SupportServices homeData={homeData?.data} />
      <PatientCare homeData={homeData?.data} />
      <OurPurpose homeData={homeData?.data} />
      <MedicalSpecialities homeData={homeData?.data?.specialities} />
      <ClinicalPanel homeData={homeData?.data?.clinical_panel} />
      <UKPatientAcquisition homeData={homeData?.data?.section_images} />
      <PatientJourney />
      <UKMumbaiSupport
        homeData={homeData?.data?.section_images?.care_across_borders}
      />
      <HotelPartners />

      <FAQ
        faqs={homeData?.data?.faqs}
        isLoading={isHomeDataLoading}
        isError={isHomeDataError}
      />
      <ContactEnquiry />
    </Layout>
  );
};

export default HomeComponents;
