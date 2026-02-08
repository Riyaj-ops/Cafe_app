import { motion } from 'motion/react';
import { ChevronLeft, Heart, Leaf, Award, Clock, MapPin, Coffee } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function AboutScreen() {
  const { goBack } = useApp();

  return (
    <div className="min-h-screen bg-background pb-24 parchment-texture">
      {/* Heritage Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4 relative">
        <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-transparent via-amber-700/30 to-transparent" />
        <button onClick={goBack} className="text-amber-700 hover:text-amber-900 transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex-1">
          <h1 className="text-3xl text-amber-900 font-serif">Our Heritage Story</h1>
          <p className="text-amber-700/60 font-serif-alt italic mt-1">A journey through time and taste</p>
        </div>
      </div>

      {/* Heritage Hero Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-6 mb-6 h-64 rounded-3xl overflow-hidden vintage-card border-amber-900/20"
      >
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2FmZSUyMGludGVyaW9yJTIwY29sb25pYWx8ZW58MXx8fHwxNzcwNTQyNjk2fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Heritage Café Interior"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="px-6 space-y-8">
        {/* Heritage Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-2xl mb-3 text-amber-900 font-serif">Our Legacy</h2>
          <div className="vintage-card border border-amber-900/20 rounded-2xl p-6">
            <p className="text-amber-800 leading-relaxed font-serif-alt">
              Established in 1892, Heritage Café began as a colonial teahouse serving weary travelers and local merchants. Through generations, we've preserved our original polished wood interiors, vintage chandeliers, and the warm amber glow that has welcomed guests for over a century. Every cup we serve honors this rich legacy.
            </p>
          </div>
        </motion.div>

        {/* Heritage Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl mb-4 text-amber-900 font-serif">Our Timeless Values</h2>
          <div className="space-y-4">
            {[
              {
                icon: Clock,
                title: 'Century of Tradition',
                description: 'Preserving authentic colonial recipes and brewing methods since 1892',
              },
              {
                icon: Coffee,
                title: 'Artisanal Excellence',
                description: 'Each beverage crafted by master baristas using time-honored techniques',
              },
              {
                icon: Heart,
                title: 'Warm Hospitality',
                description: 'Every guest treated like family in our heritage dining room',
              },
              {
                icon: Award,
                title: 'Legacy of Quality',
                description: 'Award-winning service and exceptional ingredients for over 130 years',
              },
            ].map((value, index) => (
              <div
                key={value.title}
                className="flex gap-4 p-4 vintage-card border border-amber-900/20 rounded-2xl hover:scale-105 transition-transform"
              >
                <div className="w-12 h-12 bg-amber-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <value.icon className="w-6 h-6 text-amber-700" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1 text-amber-900 font-serif">{value.title}</h3>
                  <p className="text-sm text-amber-700/80 font-serif-alt">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Heritage Founder Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="vintage-card border border-amber-900/20 rounded-3xl p-6 relative"
        >
          <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-transparent via-amber-700/30 to-transparent" />
          <p className="text-sm text-amber-700/60 font-serif-alt mb-2">From Our Archives</p>
          <p className="leading-relaxed italic mb-4 text-amber-800 font-serif">
            "We believe that great coffee brings people together across generations. Our mission is to preserve this colonial treasure, where every guest feels at home, and every cup tells a story of our rich heritage."
          </p>
          <p className="text-amber-900 font-serif">— Eleanor Harrington, Founding Family (1892)</p>
        </motion.div>

        {/* Heritage Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl mb-4 text-amber-900 font-serif">Our Historic Space</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400',
              'https://images.unsplash.com/photo-1708461646032-5743c250ac77?w=400',
              'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400',
              'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085c?w=400',
            ].map((img, index) => (
              <div
                key={index}
                className="aspect-square rounded-2xl overflow-hidden vintage-card border-amber-900/20 hover:scale-105 transition-transform"
              >
                <img
                  src={img}
                  alt={`Heritage Gallery ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
