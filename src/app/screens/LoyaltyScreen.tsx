import { motion } from 'motion/react';
import { ChevronLeft, Gift, Star, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Progress } from '../components/ui/progress';

export function LoyaltyScreen() {
  const { user, goBack } = useApp();

  if (!user) return null;

  const rewards = [
    { points: 100, reward: 'Free Coffee', unlocked: user.loyaltyPoints >= 100 },
    { points: 250, reward: 'Free Pastry', unlocked: user.loyaltyPoints >= 250 },
    { points: 450, reward: 'Free Lunch Combo', unlocked: user.loyaltyPoints >= 450 },
    { points: 750, reward: '20% Off Next Order', unlocked: user.loyaltyPoints >= 750 },
    { points: 1000, reward: 'VIP Member Status', unlocked: user.loyaltyPoints >= 1000 },
  ];

  const nextReward = rewards.find(r => !r.unlocked) || rewards[rewards.length - 1];
  const progressToNext = (user.loyaltyPoints / nextReward.points) * 100;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4">
        <button onClick={goBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl" style={{ fontFamily: 'serif' }}>
          Rewards
        </h1>
      </div>

      {/* Points Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-6 mb-6 bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground rounded-3xl p-6 shadow-xl"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-primary-foreground/20 rounded-full flex items-center justify-center">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <p className="text-primary-foreground/80 text-sm">Your Points</p>
            <p className="text-4xl">{user.loyaltyPoints}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-primary-foreground/80">Progress to next reward</span>
            <span>{nextReward.points - user.loyaltyPoints} points to go</span>
          </div>
          <Progress value={progressToNext} className="h-2" />
        </div>
      </motion.div>

      {/* How It Works */}
      <div className="px-6 mb-6">
        <h3 className="mb-3">How It Works</h3>
        <div className="bg-card border border-border rounded-2xl p-5 space-y-3">
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm text-primary">1</span>
            </div>
            <p className="text-sm text-muted-foreground pt-1">
              Earn 10 points for every $1 spent
            </p>
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm text-primary">2</span>
            </div>
            <p className="text-sm text-muted-foreground pt-1">
              Redeem points for exclusive rewards
            </p>
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm text-primary">3</span>
            </div>
            <p className="text-sm text-muted-foreground pt-1">
              Get special perks as a VIP member
            </p>
          </div>
        </div>
      </div>

      {/* Available Rewards */}
      <div className="px-6">
        <h3 className="mb-3">Available Rewards</h3>
        <div className="space-y-3">
          {rewards.map((reward, index) => (
            <motion.div
              key={reward.points}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`p-5 rounded-2xl border transition-all ${
                reward.unlocked
                  ? 'bg-primary/5 border-primary/30'
                  : 'bg-card border-border'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    reward.unlocked
                      ? 'bg-primary/20'
                      : 'bg-muted'
                  }`}
                >
                  {reward.unlocked ? (
                    <Star className="w-6 h-6 text-primary fill-primary" />
                  ) : (
                    <Gift className="w-6 h-6 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className={reward.unlocked ? 'text-primary' : ''}>
                    {reward.reward}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {reward.points} points
                  </p>
                </div>
                {reward.unlocked && (
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                    Unlocked
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
