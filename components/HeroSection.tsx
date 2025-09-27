import React from 'react';
import { Button } from '@/components/ui/button';
import { Truck, Package, MapPin, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-navy via-blue-900 to-blue-800 overflow-hidden">
      {/* Background truck image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2126&q=80" 
          alt="18 Wheeler Truck on Highway" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/80 via-blue-900/70 to-blue-800/80"></div>
      </div>
      
      {/* Secondary logistics images - removed bottom left image */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-48 rounded-xl overflow-hidden opacity-20 animate-pulse">
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Logistics Warehouse" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gold/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>
      
      {/* Floating logistics icons */}
      <div className="absolute inset-0 overflow-hidden">
        <Truck className="absolute top-20 left-20 w-8 h-8 text-gold/50 animate-bounce" style={{animationDelay: '0.5s'}} />
        <Package className="absolute top-40 right-32 w-6 h-6 text-gold/60 animate-bounce" style={{animationDelay: '1.5s'}} />
        <MapPin className="absolute bottom-32 left-1/3 w-7 h-7 text-gold/55 animate-bounce" style={{animationDelay: '2s'}} />
        <Clock className="absolute bottom-20 right-20 w-6 h-6 text-gold/50 animate-bounce" style={{animationDelay: '2.5s'}} />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-screen text-center">
        {/* Main heading - Updated with proper line breaks */}
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
          Primetime<br />
          Transportation & Logistics
        </h1>
        
        {/* Subheadline */}
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-semibold text-gold italic mb-6 leading-relaxed">
          Premium Logistics Solutions
        </h2>
        
        {/* Tagline */}
        <h3 className="text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 max-w-4xl leading-relaxed">
          AI-powered freight, last-mile delivery, and corporate transport solutions. 
          <span className="text-gold font-semibold">Trusted by Fortune 500 companies</span> nationwide.
        </h3>
        
        {/* Key stats */}
        <div className="flex flex-wrap justify-center gap-8 mb-12 text-white">
          <div className="text-center">
            <div className="text-3xl font-bold text-gold">24/7</div>
            <div className="text-sm text-gray-300">Support</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gold">50+</div>
            <div className="text-sm text-gray-300">States</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gold">99.9%</div>
            <div className="text-sm text-gray-300">On-Time</div>
          </div>
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <Button 
            size="lg" 
            className="bg-gold hover:bg-yellow-500 text-navy font-semibold px-8 py-4 text-lg rounded-xl shadow-2xl hover:shadow-gold/50 transition-all duration-300 transform hover:scale-105"
            onClick={() => navigate('/book-shipment')}
          >
            Book a Shipment
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-gold text-gold hover:bg-gold hover:text-navy font-semibold px-8 py-4 text-lg rounded-xl transition-all duration-300 transform hover:scale-105"
            onClick={() => navigate('/tracking')}
          >
            Track Your Package
          </Button>
        </div>
        
        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center items-center gap-8 text-gray-300 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span>USDOT Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span>FMCSA Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span>Bonded & Insured</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;