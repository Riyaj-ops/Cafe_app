import { motion } from 'motion/react';
import { ChevronLeft, Bell, Gift, ShoppingBag, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function NotificationsScreen() {
  const { goBack, notifications } = useApp();

  const mockNotifications = [
    {
      id: '1',
      type: 'offer',
      icon: Gift,
      title: 'Special Offer!',
      message: 'Get 20% off on all cold brews today',
      time: '2 hours ago',
      read: false,
    },
    {
      id: '2',
      type: 'order',
      icon: ShoppingBag,
      title: 'Order Ready',
      message: 'Your order #12345 is ready for pickup',
      time: '5 hours ago',
      read: false,
    },
    {
      id: '3',
      type: 'reservation',
      icon: Calendar,
      title: 'Reservation Reminder',
      message: 'Your table reservation is tomorrow at 7:00 PM',
      time: '1 day ago',
      read: true,
    },
    {
      id: '4',
      type: 'loyalty',
      icon: Gift,
      title: 'Reward Unlocked!',
      message: 'You earned a free coffee reward',
      time: '2 days ago',
      read: true,
    },
    ...notifications,
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4">
        <button onClick={goBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl" style={{ fontFamily: 'serif' }}>
          Notifications
        </h1>
      </div>

      {/* Notifications List */}
      <div className="px-6 space-y-3">
        {mockNotifications.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No notifications yet</p>
          </div>
        ) : (
          mockNotifications.map((notif, index) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`p-4 rounded-2xl border transition-all ${
                notif.read
                  ? 'bg-card border-border'
                  : 'bg-primary/5 border-primary/20'
              }`}
            >
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  notif.read ? 'bg-muted' : 'bg-primary/20'
                }`}>
                  <notif.icon className={`w-6 h-6 ${
                    notif.read ? 'text-muted-foreground' : 'text-primary'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className={notif.read ? 'text-muted-foreground' : ''}>
                      {notif.title}
                    </h4>
                    {!notif.read && (
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {notif.message}
                  </p>
                  <p className="text-xs text-muted-foreground">{notif.time}</p>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
