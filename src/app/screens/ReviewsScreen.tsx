import { motion } from 'motion/react';
import { ChevronLeft, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { reviews } from '../data';

export function ReviewsScreen() {
  const { goBack } = useApp();

  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4">
        <button onClick={goBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl" style={{ fontFamily: 'serif' }}>
          Reviews & Ratings
        </h1>
      </div>

      {/* Rating Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-6 mb-6 bg-card border border-border rounded-2xl p-6 text-center"
      >
        <div className="text-5xl mb-2">{averageRating.toFixed(1)}</div>
        <div className="flex items-center justify-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < Math.floor(averageRating)
                  ? 'fill-primary text-primary'
                  : 'text-muted'
              }`}
            />
          ))}
        </div>
        <p className="text-muted-foreground">Based on {reviews.length} reviews</p>
      </motion.div>

      {/* Reviews List */}
      <div className="px-6 space-y-4">
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-card border border-border rounded-2xl p-5"
          >
            <div className="flex items-start gap-4 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-lg">{review.userName.charAt(0)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="mb-1">{review.userName}</h4>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? 'fill-primary text-primary'
                            : 'text-muted'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {review.date.toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-3">
              {review.comment}
            </p>
            {review.image && (
              <img
                src={review.image}
                alt="Review"
                className="w-full h-48 object-cover rounded-xl"
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Add Review Button */}
      <div className="fixed bottom-6 left-6 right-6">
        <Button
          className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl shadow-lg"
        >
          Write a Review
        </Button>
      </div>
    </div>
  );
}
