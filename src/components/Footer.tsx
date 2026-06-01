import { IMAGES } from '../data';
import { Share2, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface-container w-full py-section-gap border-t border-outline-variant mt-section-gap">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-16">
        
        <div className="col-span-1 md:col-span-1 mb-8 md:mb-0">
          <div className="flex items-center gap-base mb-6">
            <img alt="Logo" className="h-10 w-auto" src={IMAGES.logo} referrerPolicy="no-referrer" />
            <span className="text-headline-md text-primary">Texture Care</span>
          </div>
          <p className="text-on-surface-variant text-sm pr-4">
            High-performance hair care for all textures. Crafted with intention, backed by science.
          </p>
        </div>

        <div className="mb-8 md:mb-0">
          <h5 className="text-label-caps text-primary mb-6">SHOP</h5>
          <ul className="space-y-4 text-on-surface-variant text-body-md">
            <li><a className="hover:text-primary transition-colors" href="#">Treatments</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Wash Day</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">New Arrivals</a></li>
          </ul>
        </div>

        <div className="mb-8 md:mb-0">
          <h5 className="text-label-caps text-primary mb-6">RESOURCES</h5>
          <ul className="space-y-4 text-on-surface-variant text-body-md">
            <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Terms of Service</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Shipping & Returns</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h5 className="text-label-caps text-primary mb-6">NEWSLETTER</h5>
          <p className="text-on-surface-variant text-sm mb-4">Join our community for tips and exclusive offers.</p>
          
          <div className="flex border-b border-primary/30 py-2 group focus-within:border-primary transition-colors">
            <input 
              className="bg-transparent border-none focus:outline-none focus:ring-0 text-sm flex-1 placeholder:text-on-surface-variant/50 text-primary" 
              placeholder="Email Address" 
              type="email"
            />
            <button className="text-label-caps text-primary hover:opacity-70 transition-opacity">JOIN</button>
          </div>
          
          <div className="flex gap-4 mt-8">
            <a href="#" className="text-primary hover:opacity-70 transition-opacity"><Share2 className="w-5 h-5" /></a>
            <a href="#" className="text-primary hover:opacity-70 transition-opacity"><Globe className="w-5 h-5" /></a>
          </div>
        </div>
      </div>

      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-on-surface-variant text-xs opacity-80">© 2026 Texture Care. All rights reserved.</p>
        <div className="flex gap-8 text-xs text-on-surface-variant text-label-caps opacity-80">
          <a className="hover:text-primary transition-colors underline underline-offset-4" href="#">Privacy Policy</a>
          <a className="hover:text-primary transition-colors underline underline-offset-4" href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
