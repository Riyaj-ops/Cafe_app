import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';

export function LocationScreen() {
  const { goBack } = useApp();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Map Placeholder */}
      <div className="h-96 bg-gradient-to-br from-primary/20 to-accent/20 relative">
        <img
          src="https://images.unsplash.com/photo-1765597115881-314368274baa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwZXh0ZXJpb3IlMjBhZXN0aGV0aWMlMjBtb2Rlcm58ZW58MXx8fHwxNzcwNTQyNTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Café Location"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        {/* Back Button */}
        <button
          onClick={goBack}
          className="absolute top-12 left-6 w-10 h-10 bg-background/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg"
        >
          ←
        </button>

        {/* Pin Marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-12 h-12 bg-destructive rounded-full flex items-center justify-center shadow-xl"
          >
            <MapPin className="w-6 h-6 text-white" />
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-8 relative z-10 space-y-6">
        {/* Address Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-3xl p-6 shadow-xl"
        >
          <h1 className="text-2xl mb-4" style={{ fontFamily: 'serif' }}>
            The Cozy Corner
          </h1>
          
          <div className="space-y-4 mb-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Address</p>
                <p>123 Coffee Street, Downtown</p>
                <p>San Francisco, CA 94102</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Hours</p>
                <p>Mon-Fri: 7:00 AM - 10:00 PM</p>
                <p>Sat-Sun: 8:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>

          <Button
            className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl mb-3"
          >
            <Navigation className="w-5 h-5 mr-2" />
            Get Directions
          </Button>

          <p className="text-sm text-muted-foreground text-center">
            Est. 12 min drive • 2.4 miles away
          </p>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-2xl overflow-hidden divide-y divide-border"
        >
          <button className="w-full p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-muted-foreground">Call Us</p>
              <p>+1 (555) 123-4567</p>
            </div>
          </button>

          <button className="w-full p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-muted-foreground">Email</p>
              <p>hello@cozy-corner.com</p>
            </div>
          </button>
        </motion.div>

        {/* Parking Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-accent/20 border border-accent/30 rounded-2xl p-5"
        >
          <h3 className="mb-2">Parking Information</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Free street parking available on Coffee Street. Paid parking garage located 1 block away on Main Street.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
