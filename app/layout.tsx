import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import SuiviParcours from "@/components/suivi-parcours";

/* L'aperçu (refonte.ti-boutik.fr) se construit sans mesure : les visites de
   contrôle ne doivent pas se mêler aux statistiques de la production.
   `NEXT_PUBLIC_SANS_UMAMI=1 npm run build` coupe Umami et le suivi du
   parcours ; sans la variable (prod), ils restent actifs. */
const SANS_UMAMI = process.env.NEXT_PUBLIC_SANS_UMAMI === "1";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SITE_KEYWORDS,
  creator: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  icons: {
    icon: "/favicon-32x32.png",
    shortcut: "/favicon-32x32.png",
    apple: "/favicon-32x32.png",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/logo-ti-boutik.jpeg",
        width: 1069,
        height: 1008,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/logo-ti-boutik.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
        {SANS_UMAMI ? null : <SuiviParcours />}
        {SANS_UMAMI ? null : (
          <>
            <script
              defer
              src="https://analytique.killian-lecrut.com/script.js"
              data-website-id="9fb7ca97-b4b5-4da6-8c62-e684fc4704c1"
            />
            <script
              defer
              src="https://analytique.killian-lecrut.com/recorder.js"
              data-website-id="9fb7ca97-b4b5-4da6-8c62-e684fc4704c1"
              data-sample-rate="1"
              data-mask-level="moderate"
              data-max-duration="300000"
            />
          </>
        )}
      </body>
    </html>
  );
}
