import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Truck, Phone, Mail, MapPin, Facebook, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gold rounded-lg">
                <Truck className="w-6 h-6 text-navy" />
              </div>
              <span className="font-heading text-xl font-bold">Primetime</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Premium logistics and transportation solutions trusted by Fortune 500 companies nationwide.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" />
                <span className="text-gray-300">5614 W Grand Parkway, Suite 102</span>
              </div>
              <div className="pl-6 text-gray-300">
                #1048, Richmond, TX 77406
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold" />
                <span className="text-gray-300">(800) 505-2790</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold" />
                <span className="text-gray-300">www.primetimetransport-logictics.com</span>
              </div>
            </div>
          </div>
          
          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-gold">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Express Freight</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Dedicated Transport</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Cross-Docking</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Cold Chain & Medical</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Final Mile Delivery</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">White Glove Service</a></li>
            </ul>
          </div>
          
          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-gold">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Our Fleet</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">News & Blog</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-gold">Stay Updated</h3>
            <p className="text-gray-300 text-sm">
              Get the latest logistics insights and industry updates.
            </p>
            <div className="space-y-3">
              <Input 
                placeholder="Enter your email" 
                className="bg-blue-800 border-blue-700 text-white placeholder-gray-400 focus:border-gold"
              />
              <Button className="w-full bg-gold hover:bg-yellow-500 text-navy font-semibold">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Trust Indicators */}
      <div className="border-t border-blue-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-300">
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
              <span>OSHA Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span>Bonded & Insured</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-blue-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-300">
              © 2024 Primetime Transportation & Logistics LLC. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4">
                <a href="#" className="text-gray-300 hover:text-gold transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-gold transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-gold transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-300">
                <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;