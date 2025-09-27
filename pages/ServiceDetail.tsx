import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Truck, Package, Clock, Shield, Globe, Users, ArrowLeft } from 'lucide-react';

const serviceDetails = {
  'ground-transportation': {
    title: 'Ground Transportation',
    icon: <Truck className="w-8 h-8" />,
    description: 'Reliable and efficient ground transportation services across the country with real-time tracking and professional handling.',
    features: [
      'Full truckload (FTL) and less-than-truckload (LTL) options',
      'Real-time GPS tracking and updates',
      'Professional drivers with clean records',
      'Flexible pickup and delivery scheduling',
      'Competitive pricing and transparent billing'
    ],
    benefits: [
      'Cost-effective shipping solutions',
      'Reliable transit times',
      'Nationwide coverage',
      'Reduced environmental impact'
    ],
    idealFor: 'Businesses of all sizes shipping goods across the continental United States'
  },
  'warehousing': {
    title: 'Warehousing Solutions',
    icon: <Package className="w-8 h-8" />,
    description: 'State-of-the-art warehousing facilities with advanced inventory management systems and secure storage solutions.',
    features: [
      'Climate-controlled storage environments',
      'Advanced inventory management systems',
      'Pick, pack, and fulfillment services',
      'Cross-docking capabilities',
      '24/7 security and monitoring systems'
    ],
    benefits: [
      'Reduce overhead and operational costs',
      'Scalable storage solutions',
      'Professional inventory management',
      'Strategic locations for faster distribution'
    ],
    idealFor: 'E-commerce businesses, manufacturers, and retailers needing flexible storage and fulfillment solutions'
  },
  'express-delivery': {
    title: 'Express Delivery',
    icon: <Clock className="w-8 h-8" />,
    description: 'Time-critical shipping solutions for urgent deliveries with guaranteed transit times and priority handling.',
    features: [
      'Same-day and next-day delivery options',
      'Guaranteed delivery times',
      'Priority handling and processing',
      'Real-time tracking and notifications',
      'Dedicated customer support'
    ],
    benefits: [
      'Meet critical business deadlines',
      'Minimize operational downtime',
      'Premium service levels',
      'Flexible scheduling options'
    ],
    idealFor: 'Time-sensitive shipments, emergency parts delivery, and critical business supplies'
  },
  'insurance-coverage': {
    title: 'Insurance Coverage',
    icon: <Shield className="w-8 h-8" />,
    description: 'Comprehensive cargo insurance protection to safeguard your valuable shipments against loss, damage, or theft.',
    features: [
      'Full replacement value coverage',
      'All-risk protection policies',
      'Quick claims processing',
      'Competitive premium rates',
      'Customizable coverage options'
    ],
    benefits: [
      'Peace of mind for valuable shipments',
      'Financial protection against losses',
      'Fast claim resolution',
      'Affordable premium rates'
    ],
    idealFor: 'High-value shipments, fragile goods, and businesses requiring comprehensive cargo protection'
  },
  'international-shipping': {
    title: 'International Shipping',
    icon: <Globe className="w-8 h-8" />,
    description: 'Global logistics solutions with customs clearance, documentation support, and worldwide delivery capabilities.',
    features: [
      'Customs clearance and documentation',
      'Multi-modal transportation options',
      'International trade compliance',
      'Global tracking and visibility',
      'Duty and tax management'
    ],
    benefits: [
      'Seamless international trade',
      'Reduced customs delays',
      'Expert regulatory compliance',
      'Worldwide delivery network'
    ],
    idealFor: 'Importers, exporters, and businesses expanding into global markets'
  },
  'customer-support': {
    title: 'Customer Support',
    icon: <Users className="w-8 h-8" />,
    description: '24/7 dedicated customer support team providing expert assistance for all your logistics needs and inquiries.',
    features: [
      '24/7 customer service availability',
      'Dedicated account managers',
      'Multi-channel support (phone, email, chat)',
      'Shipment tracking assistance',
      'Problem resolution and escalation'
    ],
    benefits: [
      'Immediate assistance when needed',
      'Personalized service experience',
      'Quick problem resolution',
      'Expert logistics guidance'
    ],
    idealFor: 'All customers requiring reliable support and assistance with their logistics operations',
    faqs: [
      {
        question: 'What are your customer support hours?',
        answer: 'Our customer support team is available 24/7, 365 days a year to assist you with any questions or concerns.'
      },
      {
        question: 'How can I track my shipment?',
        answer: 'You can track your shipment using our online tracking system with your tracking number, or contact our support team for real-time updates.'
      },
      {
        question: 'What should I do if my shipment is delayed?',
        answer: 'Contact our support team immediately. We will investigate the delay, provide updates, and work to resolve any issues as quickly as possible.'
      },
      {
        question: 'How do I file a claim for damaged goods?',
        answer: 'Contact our claims department within 24 hours of delivery. We will guide you through the claims process and work to resolve your claim promptly.'
      },
      {
        question: 'Can I change my delivery address after booking?',
        answer: 'Yes, you can request delivery address changes by contacting our support team. Additional fees may apply depending on the shipment status.'
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept major credit cards, ACH transfers, checks, and offer credit terms for qualified business customers.'
      },
      {
        question: 'Do you provide insurance for shipments?',
        answer: 'Yes, we offer comprehensive cargo insurance options to protect your shipments. Our team can help you choose the right coverage.'
      },
      {
        question: 'How do I get a shipping quote?',
        answer: 'You can get an instant quote through our online quote system or contact our sales team for personalized pricing.'
      }
    ]
  }
};

const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  
  const service = serviceId ? serviceDetails[serviceId as keyof typeof serviceDetails] : null;
  
  if (!service) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-16 py-12">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Service Not Found</h1>
            <Button onClick={() => navigate('/services')} className="bg-blue-600 hover:bg-blue-700 text-white">
              Back to Services
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Button 
              onClick={() => navigate('/services')} 
              variant="outline" 
              className="mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Services
            </Button>
            
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-4 text-3xl">
                  <div className="text-blue-600">{service.icon}</div>
                  {service.title}
                </CardTitle>
                <p className="text-lg text-gray-600 mt-4">{service.description}</p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-gray-900">Key Features</h3>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-gray-900">Benefits</h3>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">Ideal For</h3>
                  <p className="text-gray-700">{service.idealFor}</p>
                </div>
                
                {service.faqs && (
                  <div className="mt-8">
                    <h3 className="text-xl font-semibold mb-4 text-gray-900">Frequently Asked Questions</h3>
                    <Accordion type="single" collapsible className="w-full">
                      {service.faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                          <AccordionTrigger>{faq.question}</AccordionTrigger>
                          <AccordionContent>{faq.answer}</AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                )}
                
                <div className="flex gap-4 mt-8">
                  <Button 
                    onClick={() => navigate('/book-shipment')} 
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Book This Service
                  </Button>
                  <Button 
                    onClick={() => navigate('/request-quote')} 
                    variant="outline"
                  >
                    Get Quote
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ServiceDetail;