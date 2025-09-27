import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Mail, Bell, Truck, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/supabase';

const Subscribe: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    company: '',
    preferences: {
      newsletter: false,
      promotions: false,
      updates: false,
      tracking: false
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('subscriptions')
        .insert({
          email: formData.email,
          first_name: formData.firstName,
          last_name: formData.lastName,
          company: formData.company || null,
          newsletter: formData.preferences.newsletter,
          promotions: formData.preferences.promotions,
          updates: formData.preferences.updates,
          tracking: formData.preferences.tracking
        });

      if (error) {
        if (error.code === '23505') {
          toast({
            title: "Email Already Subscribed",
            description: "This email is already subscribed to our newsletter.",
            variant: "destructive"
          });
        } else {
          throw error;
        }
      } else {
        toast({
          title: "Successfully Subscribed!",
          description: "Thank you for subscribing to our newsletter. You'll receive updates soon.",
        });
        navigate('/');
      }
    } catch (error) {
      console.error('Subscription error:', error);
      toast({
        title: "Subscription Failed",
        description: "There was an error processing your subscription. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePreferenceChange = (key: string, checked: boolean) => {
    setFormData({
      ...formData,
      preferences: {
        ...formData.preferences,
        [key]: checked
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-navy mb-4">Subscribe to Our Newsletter</h1>
            <p className="text-gray-600">Stay updated with the latest logistics news, industry insights, and exclusive offers</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-6 h-6 text-gold" />
                Newsletter Subscription
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <Label htmlFor="company">Company (Optional)</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <Label className="text-base font-semibold">Subscription Preferences</Label>
                  <div className="mt-4 space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="newsletter" 
                        checked={formData.preferences.newsletter}
                        onCheckedChange={(checked) => handlePreferenceChange('newsletter', checked as boolean)}
                        disabled={isSubmitting}
                      />
                      <Label htmlFor="newsletter" className="flex items-center gap-2">
                        <Bell className="w-4 h-4" />
                        Weekly Newsletter - Industry insights and company updates
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="promotions" 
                        checked={formData.preferences.promotions}
                        onCheckedChange={(checked) => handlePreferenceChange('promotions', checked as boolean)}
                        disabled={isSubmitting}
                      />
                      <Label htmlFor="promotions" className="flex items-center gap-2">
                        <Package className="w-4 h-4" />
                        Promotions & Special Offers - Exclusive deals and discounts
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updates" 
                        checked={formData.preferences.updates}
                        onCheckedChange={(checked) => handlePreferenceChange('updates', checked as boolean)}
                        disabled={isSubmitting}
                      />
                      <Label htmlFor="updates" className="flex items-center gap-2">
                        <Truck className="w-4 h-4" />
                        Service Updates - New services and feature announcements
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="tracking" 
                        checked={formData.preferences.tracking}
                        onCheckedChange={(checked) => handlePreferenceChange('tracking', checked as boolean)}
                        disabled={isSubmitting}
                      />
                      <Label htmlFor="tracking" className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Shipment Notifications - Tracking updates and delivery alerts
                      </Label>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-navy mb-2">What You'll Get:</h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Weekly industry insights and market trends</li>
                    <li>• Exclusive shipping discounts and promotions</li>
                    <li>• Early access to new services and features</li>
                    <li>• Expert tips for optimizing your logistics operations</li>
                    <li>• Important regulatory updates and compliance information</li>
                  </ul>
                </div>

                <div className="text-xs text-gray-500">
                  By subscribing, you agree to receive emails from Primetime Transportation & Logistics. 
                  You can unsubscribe at any time. We respect your privacy and will never share your information.
                </div>

                <div className="flex gap-4">
                  <Button 
                    type="submit" 
                    className="bg-gold hover:bg-yellow-500 text-navy"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => navigate('/')}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;