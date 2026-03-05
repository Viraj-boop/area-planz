import { useState } from "react";
import { Instagram, Youtube, Facebook, Linkedin, ArrowRight } from "lucide-react";

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/areaplanzdesign", label: "Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/channel/UCRFymTzE_Aw_4n6LhBbQFsg", label: "YouTube" },
  { icon: Facebook, href: "https://www.facebook.com/areaplanzdesignsystem/", label: "Facebook" },
  { icon: Linkedin, href: "https://in.linkedin.com/in/area-planz-design-17b3a8358", label: "LinkedIn" },
];

const sitemapLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-display text-2xl font-semibold">Area Planz</span>
              <span className="font-display text-2xl font-light italic text-gold-light">Design</span>
            </div>
            <p className="body-md text-primary-foreground/60 max-w-md mb-6">
              A distinguished full-service interior design firm crafting uniquely artistic and alluring interiors since 1999. Pan India service.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:border-gold hover:bg-gold/10 transition-all"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Sitemap */}
          <div>
            <h4 className="font-display font-medium text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {sitemapLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm font-body text-primary-foreground/60 hover:text-gold-light transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-medium text-lg mb-4">Newsletter</h4>
            <p className="text-sm text-primary-foreground/60 font-body mb-4">
              Get design inspiration and project updates delivered to your inbox.
            </p>
            {subscribed ? (
              <p className="text-sm text-gold-light font-body">Thank you for subscribing! ✓</p>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-2.5 rounded-full bg-primary-foreground/10 border border-primary-foreground/10 text-sm text-primary-foreground placeholder:text-primary-foreground/30 font-body focus:outline-none focus:border-gold/50"
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:scale-105 transition-transform shrink-0"
                >
                  <ArrowRight className="w-4 h-4 text-primary-foreground" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/40 font-body">
            © {new Date().getFullYear()} Area Planz Design. All rights reserved.
          </p>
          <p className="text-xs text-primary-foreground/40 font-body">
            Office no 603, Shivom Regency, Baner Rd, Pune 411069 · +91 99221 32225
          </p>
        </div>
      </div>
    </footer>
  );
};
