"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "@/src/components/how-it-works/HowItWorks.module.css";

const steps = [
  {
    title: "40-Minute Video Consultation",
    place: "Online Consultation",
    text: "Connect with our medical team through a personalised 40-minute video consultation to discuss your medical concerns, understand your treatment options, and receive expert guidance for your healthcare journey.",
    points: [
      "One-on-one consultation with our medical team",
      "Discussion of medical history, reports, and treatment options",
      "Personalised guidance for your next steps",
    ],
  },
  {
    title: "48-Hr Review",
    place: "United Kingdom",
    text: "Your medical records are shared with the relevant clinical specialists for review.",
    points: [
      "Video consultation",
      "Treatment estimate",
      "Help with visa-related documentation",
    ],
  },
  {
    title: "VIP Arrival",
    place: "Mumbai",
    text: "From the moment you arrive in Mumbai, our team is there to coordinate.",
    points: [
      "Airport pickup",
      "Dedicated escort",
      "Local travel and hospital arrangements",
    ],
  },
  {
    title: "Surgery & Care",
    place: "Mumbai",
    text: "We coordinate with our clinical partners and help organise your recovery.",
    points: [
      "Hospital appointments and admission",
      "Treatment scheduling",
      "Recovery and stay in Mumbai",
    ],
  },
  {
    title: "UK Handover",
    place: "Back home",
    text: "Before your return, we help ensure continuity of care back in the UK.",
    points: [
      "Fit-to-fly documentation",
      "Discharge records",
      "Post-treatment follow-up arrangements",
    ],
  },
];

const support = [
  // ["Amrrut Medi", "UK Outreach", "Home visits and scan collection"],
  ["Clinical partners", "48-Hour Review", "Video consult and visa letter"],
  ["Amrrut Medi", "Travel & Visas", "Visa guidance, flights, hotels"],
  ["Clinical partners", "Fixed Quotes", "Transparent all-inclusive pricing"],
  ["Amrrut Medi", "Mumbai Escort", "Dedicated English-speaking companion"],
  ["Clinical partners", "VIP Scheduling", "Zero-wait clinic and OT slots"],
  ["Amrrut Medi", "UK Follow-Up", "Post-return GP and physio care"],
  ["Clinical partners", "Discharge Pack", "Notes, implant ID, fit-to-fly"],
];

export default function HowItWorksRoute() {
  const [active, setActive] = useState(0);

  return (
    <div className={styles.page}>
      <section className={`section-spacing ${styles.hero}`}>
        <div className={`container ${styles.wrap}`}>
          <p className="section-title">
            <span /> London to Mumbai and home again
          </p>
          <h2 className="title">
            Your route to <span>specialist care</span>
          </h2>
          <p className={styles.lead}>
            Select a stop to see what happens there.
          </p>

          <ol className={styles.route}>
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={i <= active ? styles.done : undefined}
              >
                <button
                  type="button"
                  aria-label={`${s.title}, ${s.place}`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  <span className={styles.dot}>{i + 1}</span>
                  <span className={styles.name}>{s.title}</span>
                  <span className={styles.place}>{s.place}</span>
                </button>
              </li>
            ))}
          </ol>

          {steps.map((s, i) => (
            <article
              key={s.title}
              className={styles.panel}
              hidden={i !== active}
            >
              <div>
                <p className={styles.count}>
                  Step {i + 1} of {steps.length}
                </p>
                <h3 className="div-title">{s.title}</h3>
                <p>{s.text}</p>
              </div>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}

          <div className={styles.nav}>
            <button
              type="button"
              onClick={() => setActive(active - 1)}
              disabled={active === 0}
            >
              ← Previous
            </button>
            <button
              className={styles.nextButton}
              type="button"
              onClick={() => setActive(active + 1)}
              disabled={active === steps.length - 1}
            >
              Next step →
            </button>
          </div>
        </div>
      </section>

      <section className={`section-spacing ${styles.support}`}>
        <div className={`container ${styles.wrap}`}>
          <p className="section-title">
            <span /> Our support
          </p>
          <h2 className="title">
            Who looks <span>after what</span>
          </h2>
          <ul className={styles.tiles}>
            {support.map(([owner, title, text]) => (
              <li
                key={title}
                className={
                  owner === "Amrrut Medi" ? styles.ours : styles.clinic
                }
              >
                <span>{owner}</span>
                <h3 className="div-text">{title}</h3>
                <p className="p-content">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
