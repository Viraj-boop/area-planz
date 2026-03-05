import { ArrowRight, Star } from "lucide-react";
import heroImg from "@/assets/hero-interior.jpg";

export const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Luxury interior design by Area Planz Design"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-charcoal/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full py-32">
        <div className="max-w-2xl">
          <div className="animate-reveal">
            <span className="label-text text-gold-light mb-6 block">
              Est. 1999 · Pune, India
            </span>
          </div>

          <h1 className="heading-xl text-primary-foreground mb-6 animate-reveal-delay-1">
            Transforming Spaces Into{" "}
            <span className="italic text-gold-light">Timeless</span> Experiences
          </h1>

          <p className="body-lg text-primary-foreground/80 mb-10 max-w-lg animate-reveal-delay-2">
            A distinguished full-service interior design firm crafting uniquely artistic and alluring interiors for discerning clients nationwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-reveal-delay-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-body font-medium text-base transition-all hover:scale-105 hover:shadow-xl"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 border border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-full font-body font-medium text-base transition-all hover:bg-primary-foreground/10"
            >
              View Portfolio
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center gap-6 mt-12 animate-reveal-delay-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < 5 ? "fill-gold-light text-gold-light" : "text-primary-foreground/30"}`} />
              ))}
              <span className="text-primary-foreground/80 text-sm ml-2 font-body">4.7 · 111 Reviews</span>
            </div>
            <div className="h-4 w-px bg-primary-foreground/20" />
            <span className="text-primary-foreground/70 text-sm font-body">25+ Years Experience</span>
            <div className="h-4 w-px bg-primary-foreground/20 hidden sm:block" />
            <span className="text-primary-foreground/70 text-sm font-body hidden sm:block">Pan India Service</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary-foreground/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};
