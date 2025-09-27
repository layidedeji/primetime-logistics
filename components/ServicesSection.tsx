import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Truck, Zap, Building, Snowflake, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const services = [
  {
    icon: Zap,
    title: 'Express Freight',
    description: 'Lightning-fast delivery for time-critical shipments',
    features: ['Same-day delivery', 'Real-time tracking', 'Priority handling'],
    price: 'From $99',
    id: 'expedited'
  },
  {
    icon: Truck,
    title: 'Dedicated Transport',
    description: 'Exclusive vehicle assignment for your cargo',
    features: ['Dedicated driver', 'Custom routing', 'Flexible scheduling'],
    price: 'From $299',
    id: 'full-truckload'
  },
  {
    icon: Building,
    title: 'Cross-Docking',
    description: 'Efficient warehouse-to-warehouse transfers',
    features: ['No storage fees', 'Fast turnaround', 'Inventory sync'],
    price: 'From $149',
    id: 'warehousing'
  },
  {
    icon: Snowflake,
    title: 'Cold Chain & Medical',
    description: 'Temperature-controlled logistics for sensitive goods',
    features: ['Temperature monitoring', 'HIPAA compliant', 'Specialized handling'],
    price: 'From $199',
    id: 'ltl-freight'
  },
  {
    icon: Package,
    title: 'Final Mile & White Glove',
    description: 'Premium delivery with installation and setup',
    features: ['White glove service', 'Installation included', 'Appointment scheduling'],
    price: 'From $79',
    id: 'last-mile'
  }
];

const ServicesSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-4">
            Our <span className="text-gold">Premium</span> Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive logistics solutions tailored to your business needs
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-white/80 backdrop-blur-sm cursor-pointer"
                onClick={() => navigate(`/services/${service.id}`)}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-navy to-blue-800 rounded-2xl w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-gold" />
                  </div>
                  <CardTitle className="font-heading text-xl text-navy group-hover:text-gold transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-gold rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-navy">{service.price}</span>
                    <Button 
                      className="bg-gold hover:bg-yellow-500 text-navy font-semibold px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/book-shipment');
                      }}
                    >
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center mt-16">
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-navy text-navy hover:bg-navy hover:text-white font-semibold px-8 py-4 text-lg rounded-xl transition-all duration-300"
            onClick={() => navigate('/services')}
          >
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;