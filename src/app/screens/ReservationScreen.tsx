import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Calendar as CalendarIcon, Users, MapPin, Check, Clock, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Reservation } from '../types';

export function ReservationScreen() {
  const { goBack, makeReservation, navigateTo, addNotification } = useApp();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState<'Indoor' | 'Outdoor'>('Indoor');

  const handleReservation = () => {
    const reservation: Reservation = {
      id: `res-${Date.now()}`,
      date: new Date(date),
      time,
      guests,
      seating,
      status: 'confirmed',
    };

    makeReservation(reservation);
    addNotification({
      id: `notif-${Date.now()}`,
      type: 'reservation',
      title: 'Reservation Confirmed!',
      message: `Table for ${guests} on ${new Date(date).toLocaleDateString()}`,
      date: new Date(),
    });
    navigateTo('reservation-confirmed', { reservation });
  };

  return (
    <div className="min-h-screen bg-background pb-32 parchment-texture">
      {/* Heritage Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4 relative">
        <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-transparent via-amber-700/30 to-transparent" />
        <button onClick={goBack} className="text-amber-700 hover:text-amber-900 transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex-1">
          <h1 className="text-3xl text-amber-900 font-serif">Reserve Your Table</h1>
          <p className="text-amber-700/60 font-serif-alt italic mt-1">Experience our heritage ambiance</p>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Vintage Date Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <Label htmlFor="date" className="text-amber-900 font-serif">Select Date</Label>
          <div className="relative">
            <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-700" />
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="pl-12 h-14 rounded-xl vintage-card border-amber-900/20 bg-soft-beige/50"
            />
          </div>
        </motion.div>

        {/* Heritage Time Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="space-y-2"
        >
          <Label htmlFor="time" className="text-amber-900 font-serif">Preferred Time</Label>
          <div className="relative">
            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-700" />
            <Input
              id="time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="pl-12 h-14 rounded-xl vintage-card border-amber-900/20 bg-soft-beige/50"
            />
          </div>
        </motion.div>

        {/* Heritage Guest Count */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-2"
        >
          <Label className="text-amber-900 font-serif">Number of Guests</Label>
          <div className="flex gap-3 flex-wrap">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <button
                key={num}
                onClick={() => setGuests(num)}
                className={`flex-1 min-w-[60px] h-14 rounded-xl border transition-all font-serif ${
                  guests === num
                    ? 'btn-heritage text-warm-white border-amber-900/40'
                    : 'vintage-card text-amber-900 border-amber-900/20 hover:bg-soft-beige/50'
                }`}
              >
                <Users className="w-4 h-4 mx-auto mb-1" />
                {num}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Heritage Seating Preference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="space-y-2"
        >
          <Label className="text-amber-900 font-serif">Seating Preference</Label>
          <div className="grid grid-cols-2 gap-3">
            {(['Indoor', 'Outdoor'] as const).map((option) => (
              <button
                key={option}
                onClick={() => setSeating(option)}
                className={`p-4 rounded-2xl border transition-all font-serif ${
                  seating === option
                    ? 'btn-heritage text-warm-white border-amber-900/40'
                    : 'vintage-card text-amber-900 border-amber-900/20 hover:bg-soft-beige/50'
                }`}
              >
                {option === 'Indoor' ? (
                  <MapPin className={`w-6 h-6 mx-auto mb-2 ${
                    seating === option ? 'text-warm-white' : 'text-amber-700'
                  }`} />
                ) : (
                  <Sun className={`w-6 h-6 mx-auto mb-2 ${
                    seating === option ? 'text-warm-white' : 'text-amber-700'
                  }`} />
                )}
                <p className="text-sm">{option}</p>
                <p className="text-xs opacity-80">
                  {option === 'Indoor' ? 'Heritage seating' : 'Sunset views'}
                </p>
                {seating === option && (
                  <Check className="w-4 h-4 text-warm-white mx-auto mt-2" />
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Heritage Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="vintage-card border border-amber-900/20 rounded-2xl p-4"
        >
          <p className="text-sm text-amber-800 leading-relaxed font-serif-alt">
            <strong className="text-amber-900">Please Note:</strong> Reservations are held for 15 minutes past scheduled time. Our heritage dining room awaits your arrival.
          </p>
        </motion.div>
      </div>

      {/* Heritage Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/90 backdrop-blur-xl border-t border-amber-900/20">
        <Button
          onClick={handleReservation}
          disabled={!date || !time}
          className="w-full h-14 btn-heritage text-warm-white rounded-xl shadow-lg disabled:opacity-50 hover:scale-105 transition-transform"
        >
          Confirm Heritage Reservation
        </Button>
      </div>
    </div>
  );
}
