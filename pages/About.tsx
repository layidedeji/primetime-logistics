import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Award, Globe, Clock } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Users, label: "Team Members", value: "50+" },
    { icon: Award, label: "Years Experience", value: "3+" },
    { icon: Globe, label: "Countries Served", value: "50+" },
    { icon: Clock, label: "On-Time Delivery", value: "99.5%" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">About Primetime</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leading the logistics industry with innovative solutions and exceptional service since 2021
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-3xl font-bold text-blue-600">{stat.value}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="font-medium">{stat.label}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <div className="prose max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-lg text-gray-600 mb-6">
              Founded in 2021, Primetime Transportation & Logistics has grown from a small regional carrier 
              to a leading logistics provider serving customers across North America and beyond.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our commitment to excellence, innovative technology, and customer-first approach has made us 
              the trusted partner for businesses of all sizes.
            </p>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-lg text-gray-600">
              To provide reliable, efficient, and cost-effective logistics solutions that help our customers 
              succeed in their business objectives while maintaining the highest standards of safety and service.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;