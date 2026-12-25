import { Link } from "react-router-dom";
import { company } from "../../constants/company";
import { services } from "../../constants/services";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-4">

        {/* Company Information */}
        <div>
          <Link to="/">
            <img
              src="/assets/logicbridge-full-logo-cropped.png"
              alt={company.name}
              className="mb-5 h-12 w-auto object-contain"
            />
          </Link>

          <p className="text-sm leading-7">
            Logicbridge Private Limited delivers software development and IT
            services focused on innovative, scalable and secure digital
            solutions.
          </p>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">
            Services
          </h3>

          <div className="flex flex-col gap-3 text-sm">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="transition-colors hover:text-blue-400"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">
            Useful Links
          </h3>

          <div className="flex flex-col gap-3 text-sm">
            <Link to="/#leadership" className="hover:text-blue-400">
              About Us
            </Link>

            <Link to="/services" className="hover:text-blue-400">
              Services
            </Link>

            <Link to="/#approach" className="hover:text-blue-400">
              Technologies
            </Link>

            <Link to="/careers" className="hover:text-blue-400">
              Careers
            </Link>

            <Link to="/contact" className="hover:text-blue-400">
              Contact Us
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">
            Contact
          </h3>

          <div className="flex flex-col gap-3 text-sm">
            <p>Customer satisfaction is our highest priority.</p>

            <p className="leading-6">{company.address}</p>

            <a
              href={`mailto:${company.hrEmail}`}
              className="break-all hover:text-blue-400"
            >
              {company.hrEmail}
            </a>

            <a
              href={`mailto:${company.adminEmail}`}
              className="break-all hover:text-blue-400"
            >
              {company.adminEmail}
            </a>

            <a
              href={`tel:+91${company.phone}`}
              className="hover:text-blue-400"
            >
              +91 {company.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800 px-6 py-5 text-center text-sm">
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </footer>
  );
}
