import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { X } from "lucide-react";

import portfolioLiving from "@/assets/portfolio-living.jpg";
import portfolioBedroom from "@/assets/portfolio-bedroom.jpg";
import portfolioKitchen from "@/assets/portfolio-kitchen.jpg";
import portfolioBathroom from "@/assets/portfolio-bathroom.jpg";
import portfolioOffice from "@/assets/portfolio-office.jpg";
import portfolioDining from "@/assets/portfolio-dining.jpg";

const categories = ["All", "Residential", "Commercial", "Custom Homes"];

const projects = [
  { image: portfolioLiving, title: "Lodha Belmondo", category: "Residential", location: "Pune" },
  { image: portfolioBedroom, title: "Runwal Bliss", category: "Residential", location: "Pune" },
  { image: portfolioKitchen, title: "Amanora Gateway", category: "Residential", location: "Pune" },
  { image: portfolioDining, title: "Park Titanium", category: "Residential", location: "Pune" },
  { image: portfolioBathroom, title: "Runal Gateway", category: "Residential", location: "Pune" },
  { image: portfolioOffice, title: "Corporate Studio", category: "Commercial", location: "Pune" },
];

export const PortfolioSection = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="section-padding-lg bg-background">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <span className="label-text text-primary mb-4 block">Our Work</span>
          <h2 className="heading-lg text-foreground mb-4">
            Featured{" "}
            <span className="italic text-primary">Portfolio</span>
          </h2>
          <p className="body-md text-muted-foreground max-w-xl mb-10">
            Our interior design projects provide a glimpse into our expertise. Explore spaces designed with passion and precision.
          </p>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal delay={100}>
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-body font-medium transition-all ${
                  filter === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:text-foreground hover:bg-card/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ScrollReveal key={project.title} delay={i * 80}>
              <div
                className="group cursor-pointer image-card aspect-[4/3] relative"
                onClick={() => setLightbox(i)}
              >
                <img
                  src={project.image}
                  alt={`${project.title} interior design project`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <h3 className="font-display text-xl text-primary-foreground font-medium">{project.title}</h3>
                  <p className="text-sm text-primary-foreground/70 font-body">{project.category} · {project.location}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-charcoal/95 flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={filtered[lightbox]?.image}
            alt={filtered[lightbox]?.title}
            className="max-w-full max-h-[85vh] object-contain rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-8 text-center">
            <h3 className="font-display text-2xl text-primary-foreground">{filtered[lightbox]?.title}</h3>
            <p className="text-primary-foreground/60 font-body">{filtered[lightbox]?.category}</p>
          </div>
        </div>
      )}
    </section>
  );
};
