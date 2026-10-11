import "@/styles/globals.css";

import type { AppProps } from "next/app";
import Head from "next/head";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import clsx from "clsx";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div
        className={clsx(
          inter.variable,
          spaceGrotesk.variable,
          jetbrainsMono.variable,
          "font-sans"
        )}
      >
        <Component {...pageProps} />
      </div>
    </>
  );
}
