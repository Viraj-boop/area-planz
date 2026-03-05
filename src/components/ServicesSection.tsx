import { ScrollReveal } from "./ScrollReveal";
import { Palette, Sofa, Ruler, Blinds, PenTool, Hammer } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Full-Service Interior Design",
    description: "Complete design solutions from concept to completion, crafting spaces that reflect your lifestyle and aspirations.",
  },
  {
    icon: Sofa,
    title: "Furnishings & Space Planning",
    description: "Expert curation and spatial arrangement ensuring every piece harmonizes with your vision and daily living.",
  },
  {
    icon: Ruler,
    title: "Finish Selections & Schedules",
    description: "Meticulous selection of materials, finishes, and textures — coordinated into detailed timelines.",
  },
  {
    icon: Hammer,
    title: "New Construction Interiors",
    description: "Collaborating with architects from ground up to ensure interiors are seamlessly integrated into the structure.",
  },
  {
    icon: Blinds,
    title: "Drapery & Window Treatments",
    description: "Custom window solutions that control light, enhance privacy, and add a refined finishing touch.",
  },
  {
    icon: PenTool,
    title: "Procurement & Installation",
    description: "End-to-end management of sourcing, logistics, and installation for a flawless, stress-free experience.",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="section-padding-lg bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <span className="label-text text-gold-light mb-4 block">Our Services</span>
          <h2 className="heading-lg text-primary-foreground mb-4">
            Expert Interior Design{" "}
            <span className="italic text-gold-light">Services</span>
          </h2>
          <p className="body-md text-primary-foreground/60 max-w-xl mb-16">
            As a multi-disciplinary practice, we offer comprehensive services with a focus on full-service design, new construction, and extensive renovations.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 80}>
              <div className="group p-8 rounded-2xl bg-charcoal-light/50 border border-primary-foreground/10 hover:border-gold/30 transition-all duration-500 hover:-translate-y-1">
                <service.icon className="w-8 h-8 text-gold-light mb-5 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="heading-sm text-primary-foreground mb-3">{service.title}</h3>
                <p className="body-md text-primary-foreground/50">{service.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
