import React from "react";
import Link from "next/link";
import styles from "./Banner.module.css";

const Banner = ({ homeData = {} }) => {
  const {
    title,
    description,
    video_url,
    poster_image_url,
    buttons = [],
  } = homeData;

  const primaryButton = buttons.find((button) => button.type === "primary");
  const secondaryButton = buttons.find((button) => button.type === "secondary");

  return (
    <section className={`${styles.heroSection} sitePadding`}>
      <video
        className={styles.heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster_image_url || "/images/videos/hero-poster.jpg"}
        onError={(e) => console.error("Video error:", e.currentTarget.error)}
      >
        <source
          src={video_url || "/videos/hero-banner1.mp4"}
          type="video/mp4"
        />
      </video>

      <div className={styles.heroOverlay}></div>

      <div className="container">
        <div className={styles.heroContent}>
          <h1 className="main-title bannerContent">{title}</h1>

          <p className="bannerContent">{description}</p>

          <div className="bannerContent">
            <div className={styles.heroButtons}>
              {primaryButton && (
                <Link href={primaryButton.link} className="commonBtn">
                  {primaryButton.label}
                </Link>
              )}

              {secondaryButton && (
                <Link
                  href={secondaryButton.link}
                  className={styles.secondaryBtn}
                >
                  {secondaryButton.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
