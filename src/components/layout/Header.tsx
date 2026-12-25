import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { company } from "../constants/company";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/services", label: "All Services" },
    { to: "/#approach", label: "Approach" },
    { to: "/#leadership", label: "About" },
    { to: "/careers", label: "Careers" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
          <img
            src="/assets/logicbridge-symbol.png"
            alt="LogicBridge symbol"
            className="h-8 w-8 rounded object-contain"
          />
          <span className="font-bold text-xl tracking-tight text-ink">Logic<span className="text-blue-600">bridge</span></span>
        </Link>

        <button
          type="button"
          className="text-ink md:hidden rounded-lg p-2 hover:bg-muted/50 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
        </button>

        <nav
          className={`absolute left-0 top-full w-full flex-col gap-0 bg-white border border-white/80 p-4 shadow-lg
            md:static md:w-auto md:flex-row md:items-center md:p-0 md:border-0 md:shadow-none
            ${open ? "flex" : "hidden md:flex"}`}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              end={link.to === "/"}
              className={({ isActive }) =>
                `px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors ${isActive ? "bg-blue-50 text-blue-600" : "text-ink hover:bg-muted/50 hover:text-blue-600"}`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `mt-4 md:mt-0 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors ${isActive ? "bg-blue-600 text-white" : "bg-ink text-white hover:bg-blue-700"}`
            }
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
