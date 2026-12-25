import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Link to="/" onClick={() => setOpen(false)}>
          <img
            src="/assets/logicbridge-full-logo-cropped.png"
            alt="LogicBridge Private Limited"
            className="h-12 w-auto object-contain"
          />
        </Link>

        <button
          type="button"
          className="text-gray-800 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav
          className={`absolute left-0 top-full w-full flex-col gap-6 bg-white p-6
            md:static md:w-auto md:flex-row md:items-center md:p-0
            ${open ? "flex" : "hidden md:flex"}`}
        >
          <NavLink to="/" end onClick={() => setOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/services" onClick={() => setOpen(false)}>
            All Services
          </NavLink>

          <Link to="/#approach" onClick={() => setOpen(false)}>
            Approach
          </Link>

          <Link to="/#leadership" onClick={() => setOpen(false)}>
            About
          </Link>

          <NavLink to="/careers" onClick={() => setOpen(false)}>
            Careers
          </NavLink>

          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700"
          >
            Contact
          </NavLink>
        </nav>

      </div>
    </header>
  );
}
