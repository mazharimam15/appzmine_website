
"use client";
import type { Metadata } from 'next';
import { useState, useEffect } from 'react';

// export const metadata: Metadata = {
//   title: 'Privacy Policy | Appzmine',
//   description: 'Understand how Appzmine collects, uses, and protects your personal information. Our privacy policy is written in simple terms for everyone to understand.',
// };

export default function PrivacyPolicyPage() {
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    setLastUpdated(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  return (
    <div className="bg-background font-body">
      <div className="container mx-auto max-w-4xl px-4 md:px-8 lg:px-16 py-12">
        <div className="space-y-8">
          <div>
            <h1>Privacy Policy</h1>
            <p className="text-muted-foreground">Last updated: {lastUpdated}</p>
          </div>
          
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p>Welcome to Appzmine. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice, or our practices with regards to your personal information, please contact us at info@appzmine.com.</p>

            <h2 className="mt-8 mb-4">What Information We Collect</h2>
            <p>We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products and services, when you participate in activities on the website or otherwise when you contact us.</p>
            <p>The personal information that we collect depends on the context of your interactions with us and the website, the choices you make and the products and features you use. The personal information we collect may include the following: names, phone numbers, email addresses, and other similar information.</p>
            
            <h2 className="mt-8 mb-4">How We Use Your Information</h2>
            <p>We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and or for compliance with our legal obligations. We use the information we collect or receive:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To send you marketing and promotional communications.</li>
              <li>To respond to your inquiries and solve any potential issues you might have with the use of our Services.</li>
              <li>To protect our Services from fraud monitoring and prevention.</li>
              <li>To enforce our terms, conditions and policies for business purposes, to comply with legal and regulatory requirements or in connection with our contract.</li>
            </ul>

            <h2 className="mt-8 mb-4">Will Your Information Be Shared?</h2>
            <p>We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We do not sell your data.</p>
            
            <h2 className="mt-8 mb-4">How We Keep Your Information Safe</h2>
            <p>We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or other unauthorized third parties will not be able to defeat our security and improperly collect, access, steal, or modify your information.</p>

            <h2 className="mt-8 mb-4">Your Privacy Rights</h2>
            <p>In some regions, such as the European Economic Area (EEA) and United Kingdom (UK), you have rights that allow you greater access to and control over your personal information. You may review, change, or terminate your account at any time.</p>
            
            <h2 className="mt-8 mb-4">Updates To This Notice</h2>
            <p>We may update this privacy notice from time to time. The updated version will be indicated by an updated "Revised" date and the updated version will be effective as soon as it is accessible. We encourage you to review this privacy notice frequently to be informed of how we are protecting your information.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
