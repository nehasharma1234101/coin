import './globals.css';

export const metadata = {
  title: 'Affordable Russian escorts in Delhi NCR India ₹5000',
  description:
    "Meet pocket-friendly Russian escorts in Delhi with rooms! Verified independent girls who don't charge any advance. Book without losing your Privacy. Open 24x7",
  robots: 'index, follow',
  authors: [{ name: 'Delhi escorts agency' }],
  alternates: {
    canonical: 'https://delhi-escorts-russian.co.in/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    title: 'Affordable Russian escorts in Delhi NCR India ₹5000',
    description:
      "Meet pocket-friendly Russian escorts in Delhi with rooms! Verified independent girls who don't charge any advance. Book without losing your Privacy. Open 24x7",
    url: 'https://delhi-escorts-russian.co.in/',
    siteName: 'Russian Escorts in Delhi',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Affordable Russian escorts in Delhi NCR India ₹5000',
    description:
      "Meet pocket-friendly Russian escorts in Delhi with rooms! Verified independent girls who don't charge any advance. Book without losing your Privacy. Open 24x7",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}