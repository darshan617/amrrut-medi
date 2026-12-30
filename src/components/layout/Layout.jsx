import React from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";
import SITE_HEAD from "@/src/constant";

const Layout = ({ children }) => {
  const { pathname } = useRouter();
  const title = SITE_HEAD.titlesByRoute[pathname] || SITE_HEAD.title;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={SITE_HEAD.description} />
      </Head>
      <Navbar />
      <main className="pageWrapper">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
