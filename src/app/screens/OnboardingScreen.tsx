import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, MapPin, Calendar, ShoppingBag, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';

const slides = [
  {
    icon: Coffee,
    title: 'Artisan Coffee',
    description: 'Discover our carefully curated menu of specialty coffee and handcrafted beverages',
    color: 'from-primary/20 to-primary/5',
  },
  {
    icon: ShoppingBag,
    title: 'Order Ahead',
    description: 'Skip the line! Order online for pickup, dine-in, or delivery',
    color: 'from-accent/20 to-accent/5',
  },
  {
    icon: Calendar,
    title: 'Reserve Your Table',
    description: 'Book your spot at our cozy café and enjoy the perfect ambiance',
    color: 'from-secondary/30 to-secondary/5',
  },
  {
    icon: MapPin,
    title: 'Find Us Easily',
    description: 'Get directions, view hours, and stay connected with our café',
    color: 'from-primary/15 to-accent/10',
  },
];

export function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { navigateTo } = useApp();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigateTo('auth');
    }
  };

  const handleSkip = () => {
    navigateTo('auth');
  };

  return (
    <div className="h-screen w-full bg-background flex flex-col">
      {/* Skip button */}
      <div className="p-6 flex justify-end">
        <Button variant="ghost" onClick={handleSkip} className="text-muted-foreground">
          Skip
        </Button>
      </div>

      {/* Slides */}
      <div className="flex-1 flex items-center justify-center px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="text-center max-w-md"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-br ${slides[currentSlide].color} flex items-center justify-center mb-8 shadow-lg`}
            >
              {(() => {
                const IconComponent = slides[currentSlide].icon;
                return IconComponent ? <IconComponent className="w-16 h-16 text-primary" strokeWidth={1.5} /> : null;
              })()}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl mb-4 text-foreground"
              style={{ fontFamily: 'serif' }}
            >
              {slides[currentSlide].title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground leading-relaxed"
            >
              {slides[currentSlide].description}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center gap-2 mb-8">
        {slides.map((_, index) => (
          <motion.div
            key={index}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? 'w-8 bg-primary'
                : 'w-2 bg-muted'
            }`}
            initial={false}
            animate={{
              width: index === currentSlide ? 32 : 8,
            }}
          />
        ))}
      </div>

      {/* Next button */}
      <div className="p-6">
        <Button
          onClick={handleNext}
          className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl shadow-lg"
        >
          {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          <ChevronRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}