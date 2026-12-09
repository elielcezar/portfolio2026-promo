import type { Metadata } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";

import WhatsappTracking from "./components/WhatsappTracking/WhatsappTracking";
import "./globals.css";

// Variável com o eixo opsz: sem ele os títulos saem ~4% mais largos que no
// design e quebram linha em lugares diferentes
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://elielcezar.com'),
  title: {
    default: 'Eliel Cezar - Desenvolvedor Front End & UI Designer - Programador Web',
    template: '%s | Eliel Cezar',
  },
  description: 'Especialista em desenvolvimento de sites, apps e ecommerce. Melhore o desempenho e design de seu site com um profissional com mais de 15 anos de mercado.',
  keywords: ['Desenvolvedor Web', 'Front End', 'UI Designer', 'Next.js', 'React', 'Freelancer', 'Curitiba', 'Criação de Sites', 'Programador'],
  authors: [{ name: 'Eliel Cezar', url: 'https://elielcezar.com' }],
  creator: 'Eliel Cezar',
  publisher: 'Eliel Cezar',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Eliel Cezar - Desenvolvedor Web & UI Designer',
    description: 'Especialista em desenvolvimento de sites, apps e ecommerce.',
    url: 'https://elielcezar.com',
    siteName: 'Eliel Cezar',
    images: [
      {
        url: '/logo-elielcezar.webp',
        width: 1200,
        height: 630,
        alt: 'Eliel Cezar - Desenvolvedor Web',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eliel Cezar',
    description: 'Especialista em desenvolvimento de sites, apps e ecommerce.',
    images: ['/logo-elielcezar.webp'],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Eliel Cezar",
  jobTitle: "Front End Developer & UI Designer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Curitiba",
    addressRegion: "PR",
  },
  url: "https://elielcezar.com",
  description: "Desenvolvedor web com 15 anos de experiência, especializado em Front End, Mobile e UI Design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // As variáveis das fontes ficam no <html> porque os tokens em :root
    // (--font-display etc.) são resolvidos ali, e não no <body>
    <html lang="pt-BR" className={`${bricolage.variable} ${hanken.variable} ${jetbrains.variable}`}>
      <body>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-X9E0GD719W"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-X9E0GD719W');
          `}
        </Script>
        <WhatsappTracking />
        {/* Dado estruturado vai direto no HTML (recomendação do Next), sem JS */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
