import { useRouter } from "next/router";
import Head from "next/head";
import CtaSection from "@/src/common-components/cta-section/CtaSection";
import Layout from "@/src/components/layout/Layout";
import TreatmentDetail from "@/src/components/treatments/treatment-detail/TreatmentDetail";

export default function TreatmentPage() {
  const router = useRouter();
  const { slug } = router.query;

  if (!router.isReady) {
    return null;
  }

  return (
    <Layout>
      <Head>
        <title>Treatment Details | Amrrut Medi</title>
      </Head>

      <TreatmentDetail slug={slug} />

      <CtaSection
        id="treatment-cta-title"
        animate={false}
        className="about-page-cta mb-5"
        eyebrow="HERE WHEN YOU NEED CLARITY"
        title="Ready to Take the Next Step?"
        description="Whether you are ready to explore treatment or simply gathering information, we are happy to hear from you. Nectar of Healing, Restoring Hope."
        actions={[
          { label: "View All Treatments", href: "/treatment" },
          {
            label: "Book a Consultation",
            href: "/contact-us#enquiry",
            variant: "primary",
          },
        ]}
      />
    </Layout>
  );
}
