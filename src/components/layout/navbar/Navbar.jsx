import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/src/assets/images/amrrut-logo.jpg";
import mobileLogo from "@/src/assets/images/mobile-logo.png";
import styles from "./Navbar.module.css";
import { LuCircleUserRound, } from "react-icons/lu";;
import { CiClock1, CiHeart, CiMail, CiUser } from "react-icons/ci";


const mobileLinks = [
  {
    href: "/about-us",
    title: "About Us",
    text: "Who we are",
    icon: (
      <LuCircleUserRound strokeWidth={1} size={25} />
    ),
  },
  {
    href: "/treatment",
    title: "Treatment",
    text: "Care options",
    icon: (
      <CiHeart size={25} />

    ),
  },
  {
    href: "/specialists",
    title: "Specialists",
    text: "Meet our doctors",
    icon: (
      < CiUser size={25} />

    ),
  },
  {
    href: "/how-it-works",
    title: "How It Works",
    text: "Step by step",
    icon: (
      <CiClock1 size={25} />

    ),
  },
  {
    href: "/contact-us",
    title: "Contact Us",
    text: "Get in touch",
    icon: (
      <CiMail size={25} />

    ),
  },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 992px)");
    const handleKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const handleResize = (e) => e.matches && setMenuOpen(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", handleResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", handleResize);
    };
  }, [menuOpen]);

  return (
    <header
      className={`${styles.pageHeader} ${isScrolled ? styles.scrolled : ""}`}
    >
      <div className="container">
        <div className={styles.navbar}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <Image
              src={logo}
              alt="Amrrut Medi Assistance"
              className={styles.desktopLogo}
            />
            <Image
              src={mobileLogo}
              alt="Amrrut Medi Assistance"
              className={styles.mobileLogo}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className={styles.desktopNav}>
            <Link href="/treatment">Treatment</Link>
            <Link href="/about-us">About Us</Link>
            <Link href="/specialists">Specialists</Link>
            <Link href="/how-it-works">How It Works</Link>
            <Link href="/contact-us">Contact Us</Link>
          </nav>

          {/* Desktop CTA */}
          <Link href="/contact-us" className={`${styles.desktopCTA} commonBtn`}>
            Book a Consultation
          </Link>

          {/* Mobile Toggle */}
          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Overlay */}
        <div
          className={`${styles.overlay} ${menuOpen ? styles.overlayActive : ""}`}
          onClick={closeMenu}
        />

        {/* Mobile Menu */}
        <div
          className={`${styles.offcanvas} ${menuOpen ? styles.offcanvasActive : ""}`}
          aria-hidden={!menuOpen}
        >
          <div className={styles.offcanvasHeader}>
            <Link href="/" className={styles.offcanvasLogo} onClick={closeMenu}>
              <Image src={logo} alt="Amrrut Medi Assistance" />
            </Link>

            <button
              type="button"
              className={styles.closeButton}
              onClick={closeMenu}
              aria-label="Close menu"
            >
              &times;
            </button>
          </div>

          <nav className={styles.mobileNav}>
            {mobileLinks.map(({ href, title, text, icon }, index) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                style={{ "--i": index }}
              >
                <span className={styles.iconBox}>

                  {icon}

                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  &rsaquo;
                </span>
              </Link>
            ))}
          </nav>

          <Link
            href="/contact-us"
            className={styles.mobileCTA}
            onClick={closeMenu}
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
