import { Geist, Geist_Mono } from "next/font/google";
import "./../styles/globals.scss";
import 'bootstrap/dist/css/bootstrap.min.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { NextIntlClientProvider } from 'next-intl';
import ogImage from "@/assets/images/png/ogImage.jpeg";
import Script from 'next/script';
import NavSwitcher from "@/components/navswitcher/NavSwitcher";
import Footer from "@/components/footer/Footer";
import HealthcareVerificationModal from "@/components/healthcareVerificationModal/healthcareVerificationModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata = {
  title: "Type 2 Diabetes & Obesity Management | Metabolic Health & GLP-1/GIP Therapy",
  description: "Achieve better health and weight loss with Tirzee, a clinically proven GLP-1/GIP medication. Effectively manage your Type 2 Diabetes with sustained metabolic benefits.",
  openGraph: {
    title: "Type 2 Diabetes & Obesity Management | Metabolic Health & GLP-1/GIP Therapy",
    description: "Achieve better health and weight loss with Tirzee, a clinically proven GLP-1/GIP medication. Effectively manage your Type 2 Diabetes with sustained metabolic benefits.",
    url: 'https://ms-images-staging.s3.ap-southeast-1.amazonaws.com/Tirzee.jpeg',
    images: [
      {
        url: 'https://ms-images-staging.s3.ap-southeast-1.amazonaws.com/Tirzee.jpeg', // ✅ replace with your actual OG image path or full URL
        width: 1200,
        height: 630,
        alt: "Tirzee",
      },
    ],
  },
};

const isProduction = process.env.NEXT_PUBLIC_HOSTNAME;

export default function LocaleLayout({ children, params }) {
  const { locale } = params
  return (
    <html lang={locale}>
      {isProduction == "production" && (
        <>
          {/* Google Tag Manager */}
          <Script id="gtm-head" strategy="afterInteractive">
            {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-M7MN7P7B');
          `}
          </Script>

          {/* Google Analytics */}
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-5MM4YR5W03"
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-5MM4YR5W03');
          `}
          </Script>
        </>
      )}
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {isProduction == "production" && (
          <>
            {/* Google Tag Manager (noscript) */}
            <noscript>
              <iframe
                src="https://www.googletagmanager.com/ns.html?id=GTM-M7MN7P7B"
                height="0"
                width="0"
                style={{ display: 'none', visibility: 'hidden' }}
              ></iframe>
            </noscript>
            {/* End Google Tag Manager (noscript) */}
          </>
        )}
        <NextIntlClientProvider>
          <HealthcareVerificationModal />
          <NavSwitcher />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
