import { motion } from 'motion/react';
import { CheckCircle2, Calendar, Users, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';

export function ReservationConfirmedScreen() {
  const { navigationParams, navigateTo } = useApp();
  const reservation = navigationParams?.reservation;

  if (!reservation) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle2 className="w-12 h-12 text-green-500" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl mb-2 text-center"
          style={{ fontFamily: 'serif' }}
        >
          Reservation Confirmed!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground text-center mb-8"
        >
          We look forward to seeing you
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="w-full max-w-sm bg-card border border-border rounded-2xl p-6 space-y-4"
        >
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date & Time</p>
              <p>{reservation.date.toLocaleDateString()}</p>
              <p>{reservation.time}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Guests</p>
              <p>{reservation.guests} {reservation.guests === 1 ? 'person' : 'people'}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Seating</p>
              <p>{reservation.seating}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full max-w-sm bg-accent/20 border border-accent/30 rounded-2xl p-4 mt-6"
        >
          <p className="text-sm text-center text-accent-foreground">
            A reminder has been sent to your email
          </p>
        </motion.div>
      </div>

      <div className="p-6 space-y-3 border-t border-border">
        <Button
          onClick={() => navigateTo('home')}
          className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
        >
          Back to Home
        </Button>
        <Button
          onClick={() => navigateTo('location')}
          variant="outline"
          className="w-full h-14 rounded-xl"
        >
          Get Directions
        </Button>
      </div>
    </div>
  );
}
