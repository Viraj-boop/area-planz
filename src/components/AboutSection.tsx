import { ScrollReveal } from "./ScrollReveal";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import aboutImg from "@/assets/about-team.jpg";

const stats = [
  { value: "25+", label: "Years" },
  { value: "500+", label: "Projects" },
  { value: "111", label: "Reviews" },
  { value: "4.7", label: "Rating" },
];

export const AboutSection = () => {
  return (
    <section id="about" className="section-padding-lg bg-background">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <span className="label-text text-primary mb-4 block">About Us</span>
          <h2 className="heading-lg text-foreground mb-6">
            Elevating Interior Design<br />
            <span className="italic text-primary">Since 1999</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mt-12">
          {/* Image */}
          <ScrollReveal>
            <div className="image-card aspect-[4/3]">
              <img
                src={aboutImg}
                alt="Area Planz Design team consultation"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </ScrollReveal>

          {/* Content */}
          <div className="flex flex-col justify-center">
            <ScrollReveal delay={100}>
              <p className="body-lg text-foreground/80 mb-6">
                AreaPlanz Design is a distinguished full-service interior design firm known nationally for its expertise in comprehensive interior detailing and space planning.
              </p>
              <p className="body-md text-muted-foreground mb-8">
                Specializing in creating uniquely artistic and alluring interiors, our firm is the top choice for clients seeking a distinctive product. Our focus extends to private residential projects, where we infuse a touch of luxury to craft homes that truly stand apart.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="grid grid-cols-4 gap-4 mb-8">
                {stats.map((s) => (
                  <div key={s.label} className="text-center p-4 rounded-xl bg-card">
                    <div className="text-2xl md:text-3xl font-display font-semibold text-primary">{s.value}</div>
                    <div className="text-xs font-body text-muted-foreground mt-1 uppercase tracking-wider">{s.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="space-y-3 text-sm font-body">
                <div className="flex items-start gap-3 text-foreground/70">
                  <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                  <span>Office no 603, Shivom Regency, Baner Rd, Baner, Pune, Maharashtra 411069</span>
                </div>
                <div className="flex items-center gap-3 text-foreground/70">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <a href="tel:+919922132225" className="hover:text-primary transition-colors">+91 99221 32225</a>
                </div>
                <div className="flex items-center gap-3 text-foreground/70">
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  {/* PLACEHOLDER: Email not found in Google data */}
                  <a href="mailto:info@areaplanzdesign.com" className="hover:text-primary transition-colors">info@areaplanzdesign.com</a>
                </div>
                <div className="flex items-center gap-3 text-foreground/70">
                  <Clock className="w-4 h-4 text-primary shrink-0" />
                  <span>Mon–Sat: 9 AM – 7 PM · Sun: Closed</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
