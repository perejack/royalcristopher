import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import royalLogo from '@/assets/royal-logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'Products', href: '#products' },
    { name: 'About', href: '#about' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleWhatsApp = () => {
    window.open('https://wa.me/254751073545?text=Hello! I would like to inquire about your roofing products.', '_blank');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src={royalLogo} alt="Royal Mabati" className="h-10 lg:h-12 w-auto" />
            <span className="hidden sm:block text-xl lg:text-2xl font-bold text-primary">Royal Mabati</span>
          </div>

          {/* Phone Number - Visible on mobile next to logo */}
          <div className="flex items-center lg:hidden">
            <a 
              href="tel:+254751073545"
              className="flex items-center space-x-2 text-primary hover:text-primary-glow transition-colors mr-4"
            >
              <Phone size={16} />
              <span className="text-sm font-medium">+254751073545</span>
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-foreground hover:text-primary transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  if (item.href.startsWith('#')) {
                    e.preventDefault();
                    const element = document.querySelector(item.href);
                    element?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="text-foreground hover:text-primary transition-colors font-medium relative group cursor-pointer"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Desktop Contact Info */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
              href="tel:+254751073545"
              className="flex items-center space-x-2 text-primary hover:text-primary-glow transition-colors"
            >
              <Phone size={18} />
              <span className="font-medium">+254751073545</span>
            </a>
            <Button onClick={handleWhatsApp} className="btn-premium">
              Get Quote
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border bg-white">
            <nav className="py-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => {
                  setIsMenuOpen(false);
                  if (item.href.startsWith('#')) {
                    setTimeout(() => {
                      const element = document.querySelector(item.href);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="block px-4 py-3 text-foreground hover:text-primary hover:bg-secondary/50 transition-colors font-medium"
              >
                {item.name}
              </a>
            ))}
              <div className="px-4 py-3 border-t border-border mt-2">
                <Button onClick={handleWhatsApp} className="w-full btn-hero">
                  Get Quote via WhatsApp
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;