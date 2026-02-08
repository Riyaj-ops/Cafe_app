import { motion } from 'motion/react';
import { 
  ShoppingBag, 
  Calendar, 
  Star, 
  Gift, 
  Clock,
  ChevronRight,
  Heart,
  Sparkles,
  Coffee,
  MapPin
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { menuItems } from '../data';

export function HomeScreen() {
  const { navigateTo, user, isGuest, cart } = useApp();
  const featuredItems = menuItems.filter(item => item.tags.includes('Popular')).slice(0, 4);

  return (
    <div className="min-h-screen pb-24 bg-background parchment-texture">
      {/* Heritage Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-6 pt-12 pb-6 relative"
      >
        {/* Decorative border */}
        <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-transparent via-amber-700/30 to-transparent" />
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-amber-700/70 text-sm font-serif-alt">Good Morning</p>
            <h1 className="text-3xl mt-1 text-amber-900 font-serif">
              {user ? user.name : isGuest ? 'Guest' : 'Welcome'}
            </h1>
            <p className="text-amber-800/60 text-sm mt-1 font-serif-alt italic">"Where time slows down"</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigateTo('notifications')}
              className="w-12 h-12 rounded-full vintage-card border border-amber-900/20 flex items-center justify-center relative hover:scale-105 transition-transform"
            >
              <Sparkles className="w-5 h-5 text-amber-700" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-amber-600 rounded-full" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Heritage Hero Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mx-6 mb-6 relative h-56 rounded-3xl overflow-hidden vintage-card"
      >
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2FmZSUyMGludGVyaW9yJTIwY29sb25pYWx8ZW58MXx8fHwxNzcwNTQyNjk2fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Heritage Café Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/70 via-amber-800/50 to-transparent flex flex-col justify-end p-6">
          <span className="inline-block px-3 py-1 bg-amber-600/80 backdrop-blur-sm rounded-full text-warm-white text-xs mb-2 w-fit font-serif-alt">
            Open Till 11 PM
          </span>
          <h2 className="text-warm-white text-2xl mb-1 font-serif">
            Evening Serenity
          </h2>
          <p className="text-warm-white/90 text-sm font-serif-alt italic">Perfect time for coffee and conversation</p>
        </div>
      </motion.div>

      {/* Heritage Quick Actions */}
      <div className="px-6 mb-8">
        <h3 className="text-amber-900 font-serif text-lg mb-4">Quick Access</h3>
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => navigateTo('menu')}
            className="relative h-36 rounded-2xl vintage-card border border-amber-900/20 p-5 text-left overflow-hidden group hover:scale-105 transition-transform"
          >
            <Coffee className="w-8 h-8 text-amber-700 mb-3" strokeWidth={1.5} />
            <p className="text-amber-900 font-serif">View Menu</p>
            <p className="text-amber-700/60 text-xs font-serif-alt">Heritage collection</p>
            <motion.div
              className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-600/10 rounded-full"
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            onClick={() => navigateTo('reservation')}
            className="relative h-36 rounded-2xl vintage-card border border-amber-900/20 p-5 text-left overflow-hidden group hover:scale-105 transition-transform"
          >
            <Calendar className="w-8 h-8 text-amber-700 mb-3" strokeWidth={1.5} />
            <p className="text-amber-900 font-serif">Reserve Table</p>
            <p className="text-amber-700/60 text-xs font-serif-alt">Sunset views available</p>
            <motion.div
              className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-600/10 rounded-full"
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </div>
      </div>

      {/* Heritage Status Banner */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="mx-6 mb-6 p-4 rounded-2xl vintage-card border border-amber-900/20 flex items-center gap-3"
      >
        <div className="w-3 h-3 bg-amber-600 rounded-full animate-pulse" />
        <div className="flex-1">
          <p className="text-amber-900 font-serif">We're Open!</p>
          <p className="text-amber-700/60 text-sm font-serif-alt">Closes at 11:00 PM</p>
        </div>
        <Clock className="w-5 h-5 text-amber-700" />
      </motion.div>

      {/* Heritage Loyalty Points */}
      {user && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          onClick={() => navigateTo('loyalty')}
          className="mx-6 mb-6 p-5 rounded-2xl vintage-card border border-amber-900/20 cursor-pointer hover:scale-105 transition-transform"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Gift className="w-6 h-6 text-amber-700" />
              <span className="text-amber-900 font-serif">Vintage Stamps</span>
            </div>
            <ChevronRight className="w-5 h-5 text-amber-700" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl text-amber-900 font-serif">{user.loyaltyPoints}</span>
            <span className="text-amber-700/60 font-serif-alt">stamps collected</span>
          </div>
          <p className="text-amber-700/60 text-sm mt-1 font-serif-alt italic">
            {450 - user.loyaltyPoints} stamps to next reward
          </p>
        </motion.div>
      )}

      {/* Today's Specials - Heritage Style */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg text-amber-900 font-serif">Today's Specials</h3>
          <button
            onClick={() => navigateTo('menu')}
            className="text-amber-700 text-sm flex items-center gap-1 font-serif-alt hover:text-amber-900 transition-colors"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {featuredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              onClick={() => navigateTo('menu-item', { item })}
              className="vintage-card rounded-2xl overflow-hidden border border-amber-900/20 cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="relative h-32">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {item.tags.includes('Popular') && (
                  <div className="absolute top-2 right-2 w-8 h-8 bg-amber-600/80 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Star className="w-4 h-4 text-warm-white fill-warm-white" />
                  </div>
                )}
              </div>
              <div className="p-3">
                <h4 className="text-sm mb-1 line-clamp-1 text-amber-900 font-serif">{item.name}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-amber-700 font-serif">${item.price.toFixed(2)}</span>
                  <button className="w-7 h-7 bg-amber-600/10 rounded-full flex items-center justify-center hover:bg-amber-600/20 transition-colors">
                    <Heart className="w-4 h-4 text-amber-700" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Heritage Quick Links */}
      <div className="px-6 mb-6">
        <div className="vintage-card rounded-2xl border border-amber-900/20 divide-y divide-amber-900/10 overflow-hidden">
          {[
            { icon: Star, label: 'Reviews & Community', screen: 'reviews' },
            { icon: MapPin, label: 'Our Heritage Story', screen: 'about' },
          ].map((link, index) => (
            <motion.button
              key={link.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              onClick={() => navigateTo(link.screen)}
              className="w-full p-4 flex items-center gap-4 hover:bg-amber-50/50 transition-colors"
            >
              <div className="w-10 h-10 bg-amber-600/10 rounded-xl flex items-center justify-center">
                <link.icon className="w-5 h-5 text-amber-700" />
              </div>
              <span className="flex-1 text-left text-amber-900 font-serif">{link.label}</span>
              <ChevronRight className="w-5 h-5 text-amber-700" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
