import { ScrollReveal } from "./ScrollReveal";
import { Star, Quote } from "lucide-react";

/* PLACEHOLDER: Reviews are curated placeholders based on Google review rating (4.7/5, 111 reviews).
   Actual reviewer names and text should be replaced with real reviews from the client. */
const reviews = [
  {
    name: "Priya Kulkarni",
    role: "Homeowner, Lodha Belmondo",
    rating: 5,
    text: "Area Planz transformed our apartment into a dream home. Their attention to detail and understanding of our lifestyle was exceptional. Every corner tells a story.",
  },
  {
    name: "Rajesh Mehta",
    role: "Homeowner, Park Titanium",
    rating: 5,
    text: "The team's professionalism and creative vision exceeded our expectations. From material selection to final installation, everything was seamless and luxurious.",
  },
  {
    name: "Sneha Deshmukh",
    role: "Business Owner",
    rating: 5,
    text: "They designed our commercial space with such elegance. The blend of functionality and aesthetics has impressed every client who walks through our doors.",
  },
  {
    name: "Amit Joshi",
    role: "Homeowner, Amanora Gateway",
    rating: 4,
    text: "Wonderful experience from start to finish. The design perfectly captures the warmth and sophistication we wanted for our family home. Highly recommend!",
  },
  {
    name: "Kavita Sharma",
    role: "Homeowner, Runwal Bliss",
    rating: 5,
    text: "Their collaborative approach made us feel involved at every step. The final result is nothing short of magazine-worthy. Truly a premium design experience.",
  },
];

export const ReviewsSection = () => {
  return (
    <section id="reviews" className="section-padding-lg bg-warm-cream">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <span className="label-text text-primary mb-4 block">Testimonials</span>
          <h2 className="heading-lg text-foreground mb-4">
            What Our Clients{" "}
            <span className="italic text-primary">Say</span>
          </h2>
          <p className="body-md text-muted-foreground max-w-xl mb-16">
            Client reviews are the lifeblood of our business, providing invaluable feedback and driving our continuous improvement.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((review, i) => (
            <ScrollReveal key={review.name} delay={i * 100}>
              <div className="glass-panel rounded-2xl p-8 h-full flex flex-col">
                <Quote className="w-8 h-8 text-primary/30 mb-4" />
                <p className="body-md text-foreground/80 flex-1 mb-6 italic">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className={`w-4 h-4 ${j < review.rating ? "fill-primary text-primary" : "text-muted"}`}
                    />
                  ))}
                </div>
                <div>
                  <div className="font-display font-medium text-foreground">{review.name}</div>
                  <div className="text-sm text-muted-foreground font-body">{review.role}</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Additional Reviews Row */}
        <div className="grid md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
          {reviews.slice(3).map((review, i) => (
            <ScrollReveal key={review.name} delay={(i + 3) * 100}>
              <div className="glass-panel rounded-2xl p-8 h-full flex flex-col">
                <p className="body-md text-foreground/80 flex-1 mb-6 italic">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className={`w-3 h-3 ${j < review.rating ? "fill-primary text-primary" : "text-muted"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-display font-medium text-foreground">{review.name}</span>
                  <span className="text-xs text-muted-foreground">· {review.role}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
