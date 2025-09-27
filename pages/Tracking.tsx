import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Package, MapPin, Clock, CheckCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const Tracking: React.FC = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [shipment, setShipment] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const { data, error } = await supabase
        .from('shipments')
        .select('*')
        .eq('tracking_number', trackingNumber.trim())
        .single();
      
      if (error) {
        setError('Shipment not found. Please check your tracking number.');
        setShipment(null);
      } else {
        setShipment(data);
      }
    } catch (err) {
      setError('Error tracking shipment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'in transit': return 'bg-blue-100 text-blue-800';
      case 'picked up': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not available';
    const date = new Date(dateString);
    if (date.getFullYear() < 2000) return 'Not available';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Track Your Shipment</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Enter your tracking number to get real-time updates on your shipment
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto mb-12">
            <form onSubmit={handleTrack} className="flex gap-4">
              <Input
                type="text"
                placeholder="Enter tracking number (e.g., PT-2024-001234)"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700">
                <Search className="w-4 h-4 mr-2" />
                {loading ? 'Tracking...' : 'Track'}
              </Button>
            </form>
            
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600">{error}</p>
              </div>
            )}
          </div>
          
          {shipment && (
            <div className="max-w-4xl mx-auto">
              <Card className="mb-8">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      Tracking: {shipment.tracking_number}
                    </CardTitle>
                    <Badge className={getStatusColor(shipment.status)}>
                      {shipment.status || 'Processing'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Origin
                      </h3>
                      <p className="text-gray-600">{shipment.origin || shipment.pickup_address || 'Not available'}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Destination
                      </h3>
                      <p className="text-gray-600">{shipment.destination || shipment.delivery_address || 'Not available'}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Estimated Delivery
                      </h3>
                      <p className="text-gray-600">{formatDate(shipment.estimated_delivery)}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Current Location</h3>
                      <p className="text-gray-600">{shipment.current_location || 'Processing Center'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Shipment Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="font-medium">Order Placed</p>
                        <p className="text-sm text-gray-500">{new Date(shipment.created_at).toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="font-medium">Picked Up</p>
                        <p className="text-sm text-gray-500">Package collected from {shipment.origin || shipment.pickup_address || 'pickup location'}</p>
                      </div>
                    </div>
                    {shipment.status?.toLowerCase() === 'in transit' && (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-blue-500 animate-pulse" />
                        <div>
                          <p className="font-medium">In Transit</p>
                          <p className="text-sm text-gray-500">Currently at {shipment.current_location || 'Processing Center'}</p>
                        </div>
                      </div>
                    )}
                    {shipment.status?.toLowerCase() === 'delivered' && (
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="font-medium">Delivered</p>
                          <p className="text-sm text-gray-500">Package delivered to {shipment.destination || shipment.delivery_address || 'destination'}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Tracking;