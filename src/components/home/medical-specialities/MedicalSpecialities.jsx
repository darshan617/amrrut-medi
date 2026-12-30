import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./MedicalSpecialities.module.css";
import boneIcon from "@/src/assets/images/icons/bone.png";
import eyeIcon from "@/src/assets/images/icons/eye.png";
import toothIcon from "@/src/assets/images/icons/tooth.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EMPTY_ITEMS = [];

const FALLBACK_ICONS = [boneIcon, eyeIcon, toothIcon];

const CARD_WIDTHS = ["100%", "92%", "82%"];

const PEEK_X = 0;
const PEEK_Y = 88;
const CARD_GAP = 12;

export default function MedicalSpecialities({ homeData = {} }) {
  const sectionRef = useRef(null);

  const { tag, heading_accent, heading, items = EMPTY_ITEMS } = homeData;

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section || !items.length) return;

      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(section);

      mm.add(
        "(min-width: 992px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = q("[data-card]");

          if (!cards.length) return;

          cards.forEach((card, index) => {
            gsap.set(card, {
              width: CARD_WIDTHS[index] || "100%",
              right: 0,
              left: "auto",
              x: 0,
              y: 0,
              yPercent: index === 0 ? 0 : 110,
              opacity: 1,
              zIndex: index + 1,
            });
          });

          gsap.from(q("[data-intro]"), {
            opacity: 0,
            y: 25,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          });

          gsap.from(q("[data-deck]"), {
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          });

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${window.innerHeight * cards.length}`,
              pin: true,
              pinSpacing: true,
              refreshPriority: 1,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          cards.forEach((card, index) => {
            if (index === 0) return;

            const position = index - 1;

            timeline.to(
              card,
              {
                yPercent: 0,
                opacity: 1,
                duration: 1,
                ease: "none",
              },
              position,
            );

            cards.slice(0, index).forEach((olderCard, oldIndex) => {
              const depth = index - oldIndex;

              timeline.to(
                olderCard,
                {
                  x: -(depth * PEEK_X),
                  y: -(depth * (PEEK_Y + CARD_GAP)),
                  duration: 1,
                  ease: "none",
                },
                position,
              );
            });
          });

          if (cards.length > 1) {
            const topY = -((cards.length - 1) * (PEEK_Y + CARD_GAP));

            cards.slice(1).forEach((card) => {
              timeline.to(card, {
                y: topY,
                duration: 0.6,
                ease: "power1.inOut",
              });
            });
          }

          timeline.to({}, { duration: 0.3 });

          const refreshFrame = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });

          return () => {
            cancelAnimationFrame(refreshFrame);
            timeline.scrollTrigger?.kill();
            timeline.kill();
          };
        },
      );

      mm.add("(max-width: 991.98px), (prefers-reduced-motion: reduce)", () => {
        const cards = q("[data-card]");
        const introAndCards = q("[data-intro], [data-card]");

        gsap.set(cards, {
          clearProps: "all",
        });

        gsap.set(introAndCards, {
          opacity: 1,
          y: 0,
          x: 0,
          yPercent: 0,
          xPercent: 0,
        });

        gsap.fromTo(
          introAndCards,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
              toggleActions: "play none none none",
            },
          },
        );
      });

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [items],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="specialities-heading"
      id="specialities"
    >
      <div className="container-fluid px-0">
        <div className={`row g-0 ${styles.stage}`}>
          <div className={`col-lg-5 col-12 ${styles.left}`}>
            <div className={styles.leftContent}>
              <span className="section-title" data-intro>
                <span></span>
                {tag || "Our Medical Specialities"}
              </span>

              <h2
                id="specialities-heading"
                className={styles.heading}
                data-intro
              >
                <span className={styles.accent}>
                  {heading_accent || "Three Specialities"}
                </span>
                <br />
                {heading || "One Commitment To Your Wellbeing."}
              </h2>

              <Link href="/specialists" className="commonBtn" data-intro>
                Explore Our Specialities
              </Link>
            </div>
          </div>

          <div className="col-lg-7 col-12 px-0">
            <div className={styles.deck} data-deck id="specialities-list">
              {items?.map((item, index) => {
                const cardIcon =
                  item?.icon_url ||
                  item?.icon_image ||
                  FALLBACK_ICONS[index % FALLBACK_ICONS.length];

                const cardImage = item?.image_url;

                return (
                  <article
                    key={item?.id || item?.slug || item?.title || index}
                    data-card
                    className={`${styles.card} ${styles[`card${index + 1}`] || ""}`}
                  >
                    {cardIcon && (
                      <Image
                        src={cardIcon}
                        alt=""
                        aria-hidden="true"
                        className={styles.cardIcon}
                        unoptimized
                      />
                    )}

                    {cardImage && (
                      <div className={styles.media}>
                        <Image
                          src={cardImage}
                          alt={item?.alt || item?.title || "Medical speciality"}
                          fill
                          className={styles.img}
                          unoptimized
                        />
                      </div>
                    )}

                    <div className={styles.cardContent}>
                      <h3 className={styles.cardTitle}>{item?.title}</h3>

                      <p className={styles.cardText}>{item?.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
