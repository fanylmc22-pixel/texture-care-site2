import { Search, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { IMAGES } from '../data';

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-sm">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <div className="flex items-center gap-base cursor-pointer">
          <img alt="Texture Care Logo" className="h-10 w-auto text-primary" src={IMAGES.logo} referrerPolicy="no-referrer" />
          <span className="text-headline-md text-primary tracking-tight">Texture Care</span>
        </div>
        
        <div className="hidden md:flex gap-gutter items-center">
          <a className="text-body-md uppercase tracking-widest text-primary font-bold border-b border-primary pb-1" href="#treatments">Treatments</a>
          <a className="text-body-md uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-300" href="#wash-day">Wash Day</a>
          <a className="text-body-md uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-300" href="#about">About</a>
        </div>

        <div className="flex items-center gap-gutter text-primary">
          <Search className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
          <div className="relative cursor-pointer hover:opacity-70 transition-opacity" onClick={() => setCartCount(c => c + 1)}>
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
