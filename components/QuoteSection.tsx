import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Calculator, MapPin, Package, Clock } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const QuoteSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service_type: '',
    pickup_location: '',
    delivery_location: '',
    cargo_details: '',
    preferred_date: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmitQuote = async () => {
    if (!formData.name || !formData.email || !formData.pickup_location || !formData.delivery_location || !formData.service_type) {
      setSubmitMessage('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('quotes')
        .insert([formData]);

      if (error) throw error;
      
      setSubmitMessage('Quote request submitted successfully!');
      setFormData({
        name: '', email: '', phone: '', service_type: '',
        pickup_location: '', delivery_location: '', cargo_details: '', preferred_date: ''
      });
    } catch (error) {
      setSubmitMessage('Error submitting quote request');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-4">
            Get Instant <span className="text-gold">Quote</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AI-powered pricing with real-time fuel surcharge and demand calculations
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-gray-50">
            <CardHeader>
              <CardTitle className="font-heading text-2xl text-navy text-center flex items-center justify-center gap-2">
                <Calculator className="w-6 h-6 text-gold" />
                Request Quote
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-navy">Name *</label>
                  <Input
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="border-2 border-gray-200 focus:border-gold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-navy">Email *</label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="border-2 border-gray-200 focus:border-gold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-navy">Phone</label>
                  <Input
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="border-2 border-gray-200 focus:border-gold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-navy">Service Type *</label>
                  <Select value={formData.service_type} onValueChange={(value) => setFormData({...formData, service_type: value})}>
                    <SelectTrigger className="border-2 border-gray-200 focus:border-gold">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="freight">Freight Transport</SelectItem>
                      <SelectItem value="last-mile">Last-Mile Delivery</SelectItem>
                      <SelectItem value="corporate">Corporate Transport</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-navy">Pickup Location *</label>
                  <Input
                    placeholder="City, State or ZIP"
                    value={formData.pickup_location}
                    onChange={(e) => setFormData({...formData, pickup_location: e.target.value})}
                    className="border-2 border-gray-200 focus:border-gold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-navy">Delivery Location *</label>
                  <Input
                    placeholder="City, State or ZIP"
                    value={formData.delivery_location}
                    onChange={(e) => setFormData({...formData, delivery_location: e.target.value})}
                    className="border-2 border-gray-200 focus:border-gold"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-semibold text-navy">Cargo Details</label>
                  <Textarea
                    placeholder="Describe your cargo (weight, dimensions, special requirements)"
                    value={formData.cargo_details}
                    onChange={(e) => setFormData({...formData, cargo_details: e.target.value})}
                    className="border-2 border-gray-200 focus:border-gold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-navy">Preferred Date</label>
                  <Input
                    type="date"
                    value={formData.preferred_date}
                    onChange={(e) => setFormData({...formData, preferred_date: e.target.value})}
                    className="border-2 border-gray-200 focus:border-gold"
                  />
                </div>
              </div>
              
              <div className="text-center mb-6">
                <Button 
                  onClick={handleSubmitQuote}
                  disabled={isSubmitting}
                  className="bg-gold hover:bg-yellow-500 text-navy font-semibold px-8 py-3 text-lg rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Request Quote'}
                </Button>
              </div>
              
              {submitMessage && (
                <div className={`text-center p-4 rounded-lg ${submitMessage.includes('successfully') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {submitMessage}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;