import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import data from "@/data/websiteData.json";

const ReviewsSection = () => {
  const { reviews } = data;

  return (
    <section id="reviews" className="section-padding section-alt">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">What Patients Say</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-xl p-6 card-shadow border border-border relative"
            >
              <Quote className="w-8 h-8 text-accent absolute top-4 right-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`w-4 h-4 ${j < review.rating ? "text-gold fill-gold" : "text-border"}`}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">"{review.text}"</p>
              <div className="flex justify-between items-center mt-auto">
                <p className="font-medium text-foreground text-sm">{review.name}</p>
                {review.date && (
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
