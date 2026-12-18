
import { Mail, Phone, MapPin, Linkedin, Instagram, Lock } from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Industry Expertise", href: "/industry-expertise" },
  { name: "Upload Documents", href: "/upload" },
  { name: "Client Questionnaire", href: "/questionnaire", locked: true },
  {
    name: "Healthcare Questionnaire",
    href: "/questionnaire/healthcare",
    locked: true,
  },
  { name: "Contact", href: "/contact" },
];

const Footer = () => {
  const handleNavClick = (href: string) => {
    if (href.includes("#")) {
      const elementId = href.split("#")[1];
      const element = document.getElementById(elementId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 10);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  return (
    <footer id="contact" className="bg-primary pt-20 pb-8">
      <div className="container-wide">
        <div className="grid md:grid-cols-2 lg:grid-cols-[0.95fr_0.95fr_2.05fr_1.05fr] xl:grid-cols-[1fr_0.78fr_2.2fr_1.02fr] gap-10 lg:gap-6 xl:gap-8 min-[1400px]:gap-10 mb-8">

          {/* Brand Column */}
          <div>
            <Link
              to="/"
              onClick={() => handleNavClick("/")}
              className="flex items-center gap-2 mb-6"
            >
              <img
                src="/assets/footer/Logo.png"
                alt="Anchor Business Valuations"
                className="h-96 w-auto object-contain bg-white/1 rounded-lg p-1"
              />
            </Link>

            <p className="text-primary-foreground/60 font-inter text-sm leading-relaxed mb-6">
              Anchor Business Valuations & Financial Services, LLC is a premier
              business valuation and consulting firm serving clients with
              integrity and expertise.
            </p>

            <div className="flex gap-3">
              {[
                {
                  Icon: Linkedin,
                  href: "https://www.linkedin.com/company/anchor-business-valuations-financial-services-llc/about/",
                },
                {
                  Icon: Instagram,
                  href: "https://www.instagram.com/anchor_business_valuations/",
                },
              ].map(({ Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-primary transition-all duration-300"
                >
                  <Icon className="w-5 h-5 text-primary-foreground" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div>
              <h4 className="font-playfair text-lg font-semibold text-primary-foreground mb-6">
                Quick Links
              </h4>

              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className="text-primary-foreground/60 font-inter text-sm hover:text-gold transition-colors duration-300 inline-flex items-center gap-1.5"
                    >
                      {link.name}
                      {link.locked && (
                        <Lock
                          className="w-3 h-3 text-gold/70"
                          aria-label="Password protected"
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Services */}
          <div className="md:col-span-2 lg:col-span-1">
            <div className="inline-block border-l border-gold/25 pl-6 w-full">
              <h4 className="font-playfair text-lg font-semibold text-primary-foreground mb-6 text-center">
                Our Services
              </h4>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 xl:gap-x-6 min-[1400px]:gap-x-8 gap-y-3">
                {[
                  { name: "Buy-Side Valuations", href: "/services/buy-side-transactional-valuations" },
                  { name: "Damages & Lost Profits", href: "/services/damages-lost-profit-claims" },
                  { name: "Estate & Gift Tax", href: "/services/estate-gift-tax-valuations" },
                  { name: "Fair Value Measurement", href: "/services/fair-value-measurement" },
                  { name: "Healthcare Valuations", href: "/services/healthcare-valuations" },
                  { name: "409A Valuations", href: "/services/irc-section-409a-valuation" },
                  { name: "Matrimonial Valuations", href: "/services/matrimonial-valuation-litigation-support" },
                  { name: "Quality of Earnings", href: "/services/quality-of-earnings-report" },
                  { name: "Shareholder Disputes", href: "/services/shareholder-disputes-business-divorce" },
                  { name: "Profits Interests & Tax Elections", href: "/services/valuation-of-profits-interests-and-tax-elections" },
                  { name: "Lending & Underwriting Valuations", href: "/services/valuations-for-underwriting-lending-purposes" },
                ].map((service) => (
                  <li key={service.href}>
                    <Link
                      to={service.href}
                      className="text-primary-foreground/60 font-inter text-sm hover:text-gold transition-colors duration-300 inline-block"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <div className="inline-block border-l border-gold/25 pl-6">
              <h4 className="font-playfair text-lg font-semibold text-primary-foreground mb-6">
                Contact Us
              </h4>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />

                  <div className="text-primary-foreground/60 font-inter text-sm max-w-[300px] flex flex-col gap-3">
                    <p>
                      <strong>Naples:</strong>
                      <br />
                      365 Fifth Avenue South, Suite 200, Naples, FL 34102
                    </p>

                    <p>
                      <strong>Maryland:</strong>
                      <br />
                      12 W Church St, <br />
                      Frederick, MD 21701
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-1" />

                  <span className="flex flex-col gap-1">
                    <a
                      href="tel:+12399193092"
                      className="text-primary-foreground/60 font-inter text-sm hover:text-gold transition-colors"
                    >
                      Office: (239) 919-3092
                    </a>

                    <a
                      href="tel:+13126329144"
                      className="text-primary-foreground/60 font-inter text-sm hover:text-gold transition-colors"
                    >
                      Cell: (312) 632-9144
                    </a>
                  </span>
                </li>

                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0" />

                  <a
                    href="mailto:info@anchorbv.com"
                    className="text-primary-foreground/60 font-inter text-sm hover:text-gold transition-colors"
                  >
                    info@anchorbv.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/40 font-inter text-sm">
              © 2026 Anchor Business Valuations. All rights reserved. | Powered
              by{" "}
              <a
                href="https://uncoredigital.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                Uncore Digital
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;