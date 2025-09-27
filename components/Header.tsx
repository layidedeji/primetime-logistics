import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Truck, Menu, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Tracking', href: '/tracking' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-navy to-blue-800 rounded-lg">
              <Truck className="w-6 h-6 text-gold" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl font-bold text-navy">Primetime</span>
              <span className="text-xs text-gray-500 -mt-1">Transportation & Logistics</span>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-gray-700 hover:text-gold font-medium transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Phone className="w-4 h-4 text-gold" />
              <span className="font-semibold">(800) 505-2790</span>
            </div>
            <Button size="sm" className="bg-gold hover:bg-yellow-500 text-navy font-semibold">
              Get Quote
            </Button>
          </div>
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white">
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-2 mb-8">
                  <div className="p-2 bg-gradient-to-br from-navy to-blue-800 rounded-lg">
                    <Truck className="w-6 h-6 text-gold" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-heading text-xl font-bold text-navy">Primetime</span>
                    <span className="text-xs text-gray-500 -mt-1">Transportation & Logistics</span>
                  </div>
                </div>
                
                <nav className="flex flex-col space-y-4 mb-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className="text-gray-700 hover:text-gold font-medium transition-colors duration-200 py-2 border-b border-gray-100"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                
                <div className="mt-auto space-y-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 p-4 bg-gray-50 rounded-lg">
                    <Phone className="w-4 h-4 text-gold" />
                    <span className="font-semibold">(800) 505-2790</span>
                  </div>
                  <Button className="w-full bg-gold hover:bg-yellow-500 text-navy font-semibold" onClick={() => setIsOpen(false)}>
                    Get Quote
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;