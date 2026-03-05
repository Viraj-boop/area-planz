import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";

export const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "", service: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In production, connect to a backend or form service
  };

  return (
    <section id="contact" className="section-padding-lg bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <span className="label-text text-gold-light mb-4 block">Get In Touch</span>
          <h2 className="heading-lg text-primary-foreground mb-4">
            Begin Your Design{" "}
            <span className="italic text-gold-light">Journey</span>
          </h2>
          <p className="body-md text-primary-foreground/60 max-w-xl mb-16">
            Ready to transform your space? Reach out for a consultation. We'd love to hear about your vision.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Form */}
          <ScrollReveal>
            {submitted ? (
              <div className="rounded-2xl bg-charcoal-light/50 border border-primary-foreground/10 p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-6">
                  <Send className="w-7 h-7 text-gold-light" />
                </div>
                <h3 className="heading-md text-primary-foreground mb-3">Thank You!</h3>
                <p className="body-md text-primary-foreground/60">
                  We've received your inquiry and will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl bg-charcoal-light/50 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 font-body focus:outline-none focus:border-gold/50 transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl bg-charcoal-light/50 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 font-body focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl bg-charcoal-light/50 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 font-body focus:outline-none focus:border-gold/50 transition-colors"
                  />
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl bg-charcoal-light/50 border border-primary-foreground/10 text-primary-foreground font-body focus:outline-none focus:border-gold/50 transition-colors"
                  >
                    <option value="" className="bg-charcoal">Select Service</option>
                    <option value="residential" className="bg-charcoal">Residential Design</option>
                    <option value="commercial" className="bg-charcoal">Commercial Design</option>
                    <option value="renovation" className="bg-charcoal">Renovation</option>
                    <option value="consultation" className="bg-charcoal">Consultation Only</option>
                  </select>
                </div>
                <textarea
                  placeholder="Tell us about your project..."
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-5 py-4 rounded-xl bg-charcoal-light/50 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 font-body focus:outline-none focus:border-gold/50 transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-10 py-4 rounded-full font-body font-medium text-base transition-all hover:scale-105"
                >
                  Send Inquiry
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </ScrollReveal>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            <ScrollReveal delay={100}>
              <div className="space-y-5">
                <a href="tel:+919922132225" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <Phone className="w-5 h-5 text-gold-light" />
                  </div>
                  <div>
                    <div className="text-sm text-primary-foreground/50 font-body">Call Us</div>
                    <div className="text-primary-foreground font-body font-medium">+91 99221 32225</div>
                  </div>
                </a>

                <a href="https://wa.me/919922132225" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <MessageCircle className="w-5 h-5 text-gold-light" />
                  </div>
                  <div>
                    <div className="text-sm text-primary-foreground/50 font-body">WhatsApp</div>
                    <div className="text-primary-foreground font-body font-medium">Chat with us</div>
                  </div>
                </a>

                {/* PLACEHOLDER email */}
                <a href="mailto:info@areaplanzdesign.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <Mail className="w-5 h-5 text-gold-light" />
                  </div>
                  <div>
                    <div className="text-sm text-primary-foreground/50 font-body">Email</div>
                    <div className="text-primary-foreground font-body font-medium">info@areaplanzdesign.com</div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold-light" />
                  </div>
                  <div>
                    <div className="text-sm text-primary-foreground/50 font-body">Visit Us</div>
                    <div className="text-primary-foreground font-body font-medium">
                      Office no 603, Shivom Regency,<br />
                      Baner Rd, Baner, Pune 411069
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Map Embed */}
            <ScrollReveal delay={200}>
              <div className="rounded-2xl overflow-hidden border border-primary-foreground/10 aspect-video">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.8!2d73.77!3d18.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bee835ee872b%3A0xfbdb5853f44abad!2sArea%20Planz%20Design!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Area Planz Design location"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
