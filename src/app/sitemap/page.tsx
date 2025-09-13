
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sitemap | Appzmine',
  description: 'Find all the pages on the Appzmine website in one convenient location.',
};

const mainLinks = [
  { href: '/', title: 'Home' },
  { href: '/about', title: 'About Us' },
  { href: '/services', title: 'All Services' },
  { href: '/contact', title: 'Contact Us' },
  { href: '/blog/new', title: 'Blog' },
];

const serviceLinks = [
  { href: '/services/ai-development', title: 'AI Development' },
  { href: '/services/ai-consulting', title: 'AI Consulting' },
  { href: '/services/blockchain-development', title: 'Blockchain Development' },
  { href: '/services/custom-software-development', title: 'Custom Software Development' },
  { href: '/services/enterprise-software-development', title: 'Enterprise Software Development' },
  { href: '/services/web-application-development', title: 'Web Application Development' },
  { href: '/services/software-testing-and-qa', title: 'Software Testing and QA' },
  { href: '/services/software-integration', title: 'Software Integration' },
  { href: '/services/api-development-and-integration', title: 'API Development and Integration' },
  { href: '/services/software-product-development', title: 'Software Product Development' },
  { href: '/services/software-maintenance-and-support', title: 'Software Maintenance and Support' },
  // Home page services
  { href: '/services/mern-mean-stack-development', title: 'MERN & MEAN Stack Development' },
  { href: '/services/ai-ml-solutions', title: 'AI/ML & Computer Vision' },
  { href: '/services/blockchain-smart-contracts', title: 'Blockchain & Smart Contracts' },
  { href: '/services/react-native-flutter-apps', title: 'React Native & Flutter Apps' },
  { href: '/services/agentic-ai-systems', title: 'Agentic AI Systems' },
  { href: '/services/custom-llm-integration', title: 'Custom LLM Integration' },
  { href: '/services/database-architecture', title: 'Database Architecture' },
  { href: '/services/api-microservices', title: 'APIs & Microservices' },
  { href: '/services/cloud-devops', title: 'Cloud & DevOps' },
];

const legalLinks = [
    { href: '/privacy-policy', title: 'Privacy Policy' },
    { href: '/cookie-policy', title: 'Cookie Policy' },
];

export default function SitemapPage() {
  return (
    <div className="bg-background font-body">
      <div className="container mx-auto max-w-4xl px-4 md:px-8 lg:px-16 py-12">
        <div className="space-y-12">
          <div>
            <h1 className="mb-4">Sitemap</h1>
            <p className="text-muted-foreground text-sm md:text-base">Browse all pages available on our website.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <div>
              <h2 className="text-lg md:text-xl font-bold font-headline mb-4 border-b pb-2">Main Pages</h2>
              <ul className="space-y-3">
                {mainLinks.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-primary hover:underline">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h2 className="text-lg md:text-xl font-bold font-headline mb-4 border-b pb-2">Our Services</h2>
              <ul className="space-y-3 grid grid-cols-1 md:grid-cols-2 gap-x-8">
                {serviceLinks.sort((a,b) => a.title.localeCompare(b.title)).map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-primary hover:underline">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg md:text-xl font-bold font-headline mb-4 border-b pb-2">Legal</h2>
              <ul className="space-y-3">
                {legalLinks.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-primary hover:underline">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
