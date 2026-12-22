import { useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/logo1.jpg";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Destinations", href: "#destinations" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8"
      >
        <a
          href="#home"
          aria-label="Globesprint home"
          className="flex items-center"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={logo}
            alt="Globesprint"
            className="h-11 w-32 object-contain"
          />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-gray-700 transition-colors hover:text-orange-600"
            >
              {label}
            </a>
          ))}
          <a
            href="#packages"
            className="inline-flex items-center gap-2 rounded-md bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-900"
          >
            Book a trip <FiArrowUpRight aria-hidden="true" className="text-base" />
          </a>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-md p-2 text-2xl text-gray-800 transition-colors hover:bg-orange-50 hover:text-orange-600 md:hidden"
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-gray-100 bg-white px-5 pb-5 pt-2 shadow-lg md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-gray-100 py-3 text-sm font-medium text-gray-700 transition-colors hover:text-orange-600"
              >
                {label}
              </a>
            ))}
            <a
              href="#packages"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-900"
            >
              Book a trip <FiArrowUpRight aria-hidden="true" className="text-base" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
