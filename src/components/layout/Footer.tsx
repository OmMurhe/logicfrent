import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { company } from "../../constants/company";
import { services } from "../../constants/services";

const footerCols = [
  {
    title: "Services",
    items: services.map((service) => ({
      label: service.title,
      href: `/services/${service.slug}`,
    })),
  },
  {
    title: "Company",
    items: [
      { label: "About Us", href: "/#leadership" },
      { label: "Services", href: "/services" },
      { label: "Technologies", href: "/#approach" },
      { label: "Careers", href: "/careers" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Contact",
    items: [
      {
        label: company.address,
        href: "https://www.google.com/maps/search/?api=1&query=Plot+No+13+Bhagya+Nagar+Aurangabad+Maharashtra+431001",
        icon: <MapPin size={18} strokeWidth={1.5} />,
      },
      {
        label: company.hrEmail,
        href: `mailto:${company.hrEmail}`,
        icon: <Mail size={18} strokeWidth={1.5} />,
      },
      {
        label: company.adminEmail,
        href: `mailto:${company.adminEmail}`,
        icon: <Mail size={18} strokeWidth={1.5} />,
      },
      {
        label: `+91 ${company.phone}`,
        href: `tel:+91${company.phone}`,
        icon: <Phone size={18} strokeWidth={1.5} />,
      },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-footer-bg text-muted">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-4 lg:gap-16">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <img
                src="/assets/logicbridge-symbol.png"
                alt="LogicBridge symbol"
                className="h-8 w-8 rounded object-contain"
              />
              <span className="font-bold text-xl tracking-tight text-white">Logic<span className="text-lime">bridge</span></span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Logicbridge Private Limited delivers software development and IT
              services focused on scalable, secure digital solutions for growing
              businesses.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={`https://www.${company.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center border border-white/20 bg-white/5 hover:bg-white/10 transition-colors text-white"
              >
                <Globe size={20} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {footerCols.slice(1).map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <div className="flex flex-col gap-2.5 text-sm">
                {col.items.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    {item.icon && <span className="text-lime">{item.icon}</span>}
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-muted hover:text-lime transition-colors break-all"
                    >
                      {item.label}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
          <p className="text-muted">
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="text-muted">
            Registered: {company.address}
          </p>
        </div>
      </div>
    </footer>
  );
}
