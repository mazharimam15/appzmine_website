
import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { ClientLayout } from '@/components/layout/client-layout';
import { Inter } from 'next/font/google';

export const metadata: Metadata = {
  title: 'Elite Software Development Agency | Nagpur, India & Dubai, UAE',
  description: 'Combining India\'s world-class development expertise with UAE\'s business excellence. Our teams in Nagpur and Dubai deliver cutting-edge full-stack development, AI solutions, and blockchain technology to businesses across India, UAE, and globally.',
};

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What technologies do you specialize in?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We specialize in full-stack JavaScript development using MERN stack (MongoDB, Express.js, React, Node.js) and MEAN stack (MongoDB, Express.js, Angular, Node.js). Our expertise also includes AI/ML solutions with Python, TensorFlow, and OpenCV, blockchain development with Solidity and Web3, and cross-platform mobile apps using React Native and Flutter."
      }
    },
    {
      "@type": "Question", 
      "name": "How long does it take to develop a web application?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Project timelines vary based on complexity and requirements. Simple web applications typically take 6-8 weeks, while complex full-stack applications with AI integration can take 12-20 weeks from concept to deployment. We provide detailed project timelines and milestones during the planning phase to ensure transparency."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide ongoing support after launch?", 
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we offer comprehensive post-launch support including 24/7 technical support, regular maintenance, security updates, performance optimization, bug fixes, and feature enhancements. Our support packages are designed to keep your applications running smoothly and securely."
      }
    },
    {
      "@type": "Question",
      "name": "Can you integrate AI features into existing applications?",
      "acceptedAnswer": {
        "@type": "Answer", 
        "text": "Absolutely! We specialize in enhancing existing applications with AI capabilities including chatbots, recommendation systems, predictive analytics, computer vision features, natural language processing, and automated workflows. Our team can assess your current system and implement AI features seamlessly."
      }
    },
    {
      "@type": "Question",
      "name": "What makes your blockchain development different?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our blockchain team focuses on practical business applications and real-world value rather than just technical implementation. We develop smart contracts, DeFi platforms, NFT marketplaces, and cryptocurrency solutions that provide measurable ROI. We ensure security, scalability, and compliance with industry standards."
      }
    },
    {
      "@type": "Question",
      "name": "What is your development process?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We follow an agile development methodology with 5 key phases: Discovery & Planning, Design & Architecture, Development & Testing, Deployment & Launch, and ongoing Support & Maintenance. We provide regular updates and involve clients in the process to ensure the final product meets their expectations."
      }
    },
    {
      "@type": "Question", 
      "name": "Do you develop mobile apps for both iOS and Android?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we develop mobile applications for both iOS and Android platforms. We specialize in cross-platform development using React Native and Flutter, which allows us to create apps that work seamlessly on both platforms while reducing development time and costs."
      }
    },
    {
      "@type": "Question",
      "name": "What AI and machine learning services do you offer?",
      "acceptedAnswer": {
        "@type": "Answer", 
        "text": "We offer comprehensive AI/ML services including custom machine learning model development, computer vision applications using OpenCV, natural language processing (NLP), predictive analytics, AI chatbots, recommendation systems, and large language model (LLM) integration for businesses."
      }
    }
  ]
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Appzmine",
  "alternateName": "Appzmine",
  "url": "https://appzmine.com",
  "logo": "https://appzmine.com/logo.png",
  "description": "International full-stack development agency with offices in Nagpur, India and Dubai, UAE, specializing in MERN/MEAN stack, AI/ML solutions, blockchain technology, and mobile app development serving global clients.",
  "address": [
    {
      "@type": "PostalAddress",
      "name": "Development Center - Nagpur, India",
      "streetAddress": "203, Second floor Utkarsh Nirman, Mangalwari Bazar in front of Mangalwari Complex Sadar",
      "addressLocality": "Nagpur",
      "addressRegion": "Maharashtra", 
      "postalCode": "440001",
      "addressCountry": "IN",
      "telephone": "+91-955-251-4862"
    },
    {
      "@type": "PostalAddress", 
      "name": "Business Office - Dubai, UAE",
      "streetAddress": "208, Park Avenue Building, Dubai Silicon Oasis",
      "addressLocality": "Dubai",
      "addressRegion": "Dubai",
      "postalCode": "51150", 
      "addressCountry": "AE",
      "telephone": "+971-585-596269"
    }
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+91-955-251-4862",
      "contactType": "customer service",
      "email": "info@appzmine.com",
      "availableLanguage": ["English", "Hindi", "Marathi"],
      "areaServed": ["IN", "Asia Pacific"],
      "hoursAvailable": "Mo-Sa 09:00-18:00"
    },
    {
      "@type": "ContactPoint",
      "telephone": "+971-585-596269", 
      "contactType": "customer service",
      "email": "info@appzmine.com",
      "availableLanguage": ["English", "Arabic"],
      "areaServed": ["AE", "GCC", "Middle East"],
      "hoursAvailable": "Su-Th 09:00-18:00"
    }
  ],
  "sameAs": [
    "https://linkedin.com/company/appzmine",
    "https://github.com/appzmine",
    "https://twitter.com/appzmine"
  ],
  "areaServed": ["IN", "AE", "GCC", "Asia Pacific", "Worldwide"],
  "knowsAbout": [
    "Full Stack Development India",
    "MERN Stack Development Nagpur",
    "AI Development UAE", 
    "Blockchain Development Dubai",
    "Mobile App Development India",
    "Software Development UAE"
  ]
};

const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Software Development",
    "provider": {
      "@type": "Organization",
      "name": "Appzmine"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Development Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Full Stack Web Development",
            "description": "MERN and MEAN stack development services"
          }
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Service",
            "name": "AI/ML Development",
            "description": "Artificial intelligence and machine learning solutions"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service", 
            "name": "Blockchain Development",
            "description": "Smart contracts and decentralized application development"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Mobile App Development", 
            "description": "React Native and Flutter cross-platform mobile apps"
          }
        }
      ]
    },
    "areaServed": "Worldwide",
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": "https://appzmine.com",
    }
  };


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
         <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      </head>
      <body className={cn('font-body antialiased overflow-x-clip', inter.className)}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
