import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';

interface Quote {
  id: string;
  name: string;
  email: string;
  service_type: string;
  pickup_location: string;
  delivery_location: string;
  status: string;
  created_at: string;
}

interface Shipment {
  id: string;
  tracking_number: string;
  customer_name: string;
  status: string;
  pickup_location: string;
  delivery_location: string;
}

const AdminPanel: React.FC = () => {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [activeTab, setActiveTab] = useState('quotes');

  useEffect(() => {
    fetchQuotes();
    fetchShipments();
  }, []);

  const fetchQuotes = async () => {
    const { data } = await supabase
      .from('quotes')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setQuotes(data);
  };

  const fetchShipments = async () => {
    const { data } = await supabase
      .from('shipments')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setShipments(data);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-navy mb-8">Admin Dashboard</h1>
        
        <div className="flex gap-4 mb-6">
          <Button 
            onClick={() => setActiveTab('quotes')}
            className={activeTab === 'quotes' ? 'bg-gold text-navy' : 'bg-gray-200 text-gray-700'}
          >
            Quote Requests ({quotes.length})
          </Button>
          <Button 
            onClick={() => setActiveTab('shipments')}
            className={activeTab === 'shipments' ? 'bg-gold text-navy' : 'bg-gray-200 text-gray-700'}
          >
            Shipments ({shipments.length})
          </Button>
        </div>

        {activeTab === 'quotes' && (
          <div className="grid gap-4">
            {quotes.map((quote) => (
              <Card key={quote.id}>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">{quote.name}</CardTitle>
                    <Badge className="bg-blue-500 text-white">{quote.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><strong>Email:</strong> {quote.email}</div>
                    <div><strong>Service:</strong> {quote.service_type}</div>
                    <div><strong>From:</strong> {quote.pickup_location}</div>
                    <div><strong>To:</strong> {quote.delivery_location}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'shipments' && (
          <div className="grid gap-4">
            {shipments.map((shipment) => (
              <Card key={shipment.id}>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">{shipment.tracking_number}</CardTitle>
                    <Badge className="bg-green-500 text-white">{shipment.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><strong>Customer:</strong> {shipment.customer_name}</div>
                    <div><strong>Status:</strong> {shipment.status}</div>
                    <div><strong>From:</strong> {shipment.pickup_location}</div>
                    <div><strong>To:</strong> {shipment.delivery_location}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;