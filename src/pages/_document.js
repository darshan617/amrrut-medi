import { Html, Head, Main, NextScript } from "next/document";
import mobileLogo from "@/src/assets/images/mobile-logo.png";

export default function Document() {
  return (
    <Html lang="en" data-scroll-behavior="smooth">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href={mobileLogo.src} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
