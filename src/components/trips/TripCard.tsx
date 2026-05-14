'use client';

import { Calendar, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ReputationBadge } from '@/components/reputation/ReputationBadge';

interface TripCardProps {
  trip: {
    id: string;
    route: string;
    driver: string;
    time: string;
    date: string;
    status: 'scheduled' | 'started' | 'completed';
    reputation: number;
  };
}

export function TripCard({ trip }: TripCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row">
          <div className="flex-1 p-6">
            <div className="flex items-center justify-between mb-4">
              <ReputationBadge score={trip.reputation} />
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                trip.status === 'completed' ? 'bg-green-100 text-green-700' : 
                trip.status === 'started' ? 'bg-blue-100 text-blue-700 animate-pulse' : 
                'bg-gray-100 text-gray-700'
              }`}>
                {trip.status}
              </span>
            </div>
            
            <h3 className="text-lg font-bold mb-2">{trip.route}</h3>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>Victoria Island Main Gate</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  {trip.date}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  {trip.time}
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex items-center gap-3 border-t pt-4">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-bold text-xs">
                {trip.driver[0]}
              </div>
              <div>
                <p className="text-xs font-bold">{trip.driver}</p>
                <p className="text-[10px] text-muted-foreground">Assigned Driver</p>
              </div>
            </div>
          </div>
          
          <div className="bg-secondary/20 md:w-48 p-6 flex flex-col justify-center gap-3 border-t md:border-t-0 md:border-l">
            {trip.status === 'scheduled' && (
              <Button className="w-full">Track Route</Button>
            )}
            {trip.status === 'started' && (
              <Button className="w-full bg-blue-600 hover:bg-blue-700">Check In</Button>
            )}
            {trip.status === 'completed' && (
              <Button variant="outline" className="w-full gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Confirmed
              </Button>
            )}
            <Button variant="ghost" size="sm" className="text-[10px]">View Details</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
