import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Truck, CheckCircle, Package } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface Shipment {
  id: string;
  tracking_number: string;
  customer_name: string;
  pickup_location: string;
  delivery_location: string;
  status: string;
  current_location: string;
  estimated_delivery: string;
  notes: string;
}

const TrackingSection: React.FC = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async () => {
    if (!trackingNumber.trim()) {
      setError('Please enter a tracking number');
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      const { data, error } = await supabase
        .from('shipments')
        .select('*')
        .eq('tracking_number', trackingNumber.trim())
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          setError('Tracking number not found');
        } else {
          setError('Error retrieving shipment information');
        }
        setShipment(null);
      } else {
        setShipment(data);
      }
    } catch (err) {
      setError('Error retrieving shipment information');
      setShipment(null);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered': return 'bg-green-500';
      case 'in transit': return 'bg-blue-500';
      case 'out for delivery': return 'bg-yellow-500';
      case 'pending': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-navy via-blue-900 to-blue-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            AI-Powered <span className="text-gold">Package Tracking</span>
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Real-time visibility into your shipments with predictive delivery insights
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {/* Tracking Input */}
          <Card className="mb-8 bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
            <CardHeader>
              <CardTitle className="font-heading text-2xl text-navy text-center">
                Track Your Shipment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  placeholder="Enter tracking number (e.g., PT-2024-001234)"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="flex-1 text-lg py-3 border-2 border-gray-200 focus:border-gold rounded-lg"
                />
                <Button 
                  onClick={handleTrack}
                  disabled={isLoading}
                  className="bg-gold hover:bg-yellow-500 text-navy font-semibold px-8 py-3 text-lg rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                >
                  {isLoading ? 'Tracking...' : 'Track Package'}
                </Button>
              </div>
              {error && (
                <div className="mt-4 p-3 bg-red-100 text-red-800 rounded-lg">
                  {error}
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Tracking Results */}
          {shipment && (
            <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl animate-slide-in">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-heading text-xl text-navy">
                    Tracking: {shipment.tracking_number}
                  </CardTitle>
                  <Badge className={`${getStatusColor(shipment.status)} text-white px-3 py-1 rounded-full`}>
                    {shipment.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {/* Shipment Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                    <MapPin className="w-6 h-6 text-gold" />
                    <div>
                      <div className="font-semibold text-navy">From</div>
                      <div className="text-gray-600">{shipment.pickup_location}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                    <MapPin className="w-6 h-6 text-gold" />
                    <div>
                      <div className="font-semibold text-navy">To</div>
                      <div className="text-gray-600">{shipment.delivery_location}</div>
                    </div>
                  </div>
                  {shipment.current_location && (
                    <div className="flex items-center gap-3 p-4 bg-yellow-50 rounded-lg">
                      <Truck className="w-6 h-6 text-gold" />
                      <div>
                        <div className="font-semibold text-navy">Current Location</div>
                        <div className="text-gray-600">{shipment.current_location}</div>
                      </div>
                    </div>
                  )}
                  {shipment.estimated_delivery && (
                    <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg">
                      <Clock className="w-6 h-6 text-gold" />
                      <div>
                        <div className="font-semibold text-navy">Estimated Delivery</div>
                        <div className="text-gray-600">{new Date(shipment.estimated_delivery).toLocaleDateString()}</div>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Customer Info */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="font-semibold text-navy mb-2">Customer: {shipment.customer_name}</div>
                  {shipment.notes && (
                    <div className="text-gray-600">
                      <strong>Notes:</strong> {shipment.notes}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
};

export default TrackingSection;