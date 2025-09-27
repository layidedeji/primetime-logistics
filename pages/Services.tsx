import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck, Package, Clock, Shield, Globe, Users } from 'lucide-react';

const Services: React.FC = () => {
  const navigate = useNavigate();
  
  const services = [
    {
      id: 'ground-transportation',
      icon: Truck,
      title: "Ground Transportation",
      description: "Reliable trucking services across the country with real-time tracking."
    },
    {
      id: 'warehousing',
      icon: Package,
      title: "Warehousing",
      description: "Secure storage solutions with inventory management systems."
    },
    {
      id: 'express-delivery',
      icon: Clock,
      title: "Express Delivery",
      description: "Fast delivery options for time-sensitive shipments."
    },
    {
      id: 'insurance-coverage',
      icon: Shield,
      title: "Insurance Coverage",
      description: "Comprehensive protection for your valuable cargo."
    },
    {
      id: 'international-shipping',
      icon: Globe,
      title: "International Shipping",
      description: "Global logistics solutions with customs clearance."
    },
    {
      id: 'customer-support',
      icon: Users,
      title: "Customer Support",
      description: "24/7 dedicated support team for all your logistics needs."
    }
  ];

  const handleServiceClick = (serviceId: string) => {
    navigate(`/services/${serviceId}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive logistics solutions tailored to meet your transportation needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card 
                  key={index} 
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => handleServiceClick(service.id)}
                >
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{service.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Services;