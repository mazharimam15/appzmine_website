
import Link from "next/link";
import Image from "next/image";
import { Ripple } from "../magicui/ripple";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-transparent border-t relative overflow-hidden min-h-[26rem] flex flex-col">
      <div className="absolute inset-0 bottom-0 w-full h-full">
        <Ripple />
      </div>
      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10 flex-grow flex flex-col justify-end">
        <div className="px-4 md:px-8 lg:px-16">
          {/* Top section: Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 md:mb-12">
            <div className="lg:col-span-1 mb-4 md:mb-0">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <img src="https://cdn.builder.io/api/v1/image/assets%2Fdc128ae87ac540329101178fcb686138%2Fef1f46c00cf34c83ad1842ecf0a048a8?format=webp&width=96" alt="Appzmine logo" width={48} height={48} />
                <span className="font-headline text-xl font-bold">Appzmine</span>
              </Link>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold mb-2 text-foreground">Contacts</h3>
              <p className="text-muted-foreground text-sm">+971 585 596269</p>
              <p className="text-muted-foreground text-sm">info@appzmine.com</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold mb-2 text-foreground">Office Nagpur</h3>
              <p className="text-muted-foreground text-sm">203, Second floor Utkarsh Nirman, Mangalwari Bazar in front of Mangalwari Complex Sadar, Nagpur-440001.</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold mb-2 text-foreground">Office Dubai</h3>
              <p className="text-muted-foreground text-sm">208, Park Avenue Building Dubai Silicon Oasis Dubai, UAE, PO BOX 51150</p>
            </div>
          </div>

          <div className="border-b border-border mb-8 md:mb-12"></div>
          
          {/* Services Links */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8 md:mb-12">
            <div className="space-y-4">
              <h3 className="font-semibold text-sm text-foreground uppercase tracking-wider">BLOCKCHAIN</h3>
              <ul className="space-y-2">
                <li><Link href="/services/blockchain-development" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Blockchain Development</Link></li>
                <li><Link href="/services/blockchain-development" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Smart Contracts</Link></li>
                <li><Link href="/services/blockchain-development" className="text-muted-foreground hover:text-foreground transition-colors text-sm">NFT Development</Link></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold text-sm text-foreground uppercase tracking-wider">AI SOLUTIONS</h3>
              <ul className="space-y-2">
                <li><Link href="/services/ai-development" className="text-muted-foreground hover:text-foreground transition-colors text-sm">AI Development</Link></li>
                <li><Link href="/services/ai-development" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Machine Learning</Link></li>
                <li><Link href="/services/ai-consulting" className="text-muted-foreground hover:text-foreground transition-colors text-sm">AI Consulting</Link></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold text-sm text-foreground uppercase tracking-wider">SERVICES</h3>
              <ul className="space-y-2">
                <li><Link href="/services/web-application-development" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Web Development</Link></li>
                <li><Link href="/services/software-testing-and-qa" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Software Testing</Link></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold text-sm text-foreground uppercase tracking-wider">COMPANY</h3>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors text-sm">About Us</Link></li>
                <li><Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Contact Us</Link></li>
                <li><Link href="/privacy-policy" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Privacy Policy</Link></li>
                <li><Link href="/cookie-policy" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Cookie Policy</Link></li>
                <li><Link href="/sitemap" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Sitemap</Link></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-8 md:mt-16 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Appzmine. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
