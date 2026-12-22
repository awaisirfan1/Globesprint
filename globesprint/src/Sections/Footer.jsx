
import { FaGlobeAmericas } from "react-icons/fa";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-950 px-5 text-white">
      <div className="mx-auto max-w-7xl py-14 lg:py-16">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <a
              href="#home"
              aria-label="Globesprint home"
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-600">
                <FaGlobeAmericas aria-hidden="true" className="text-xl" />
              </span>
              <span className="font-fakhwang text-2xl font-bold tracking-wide">
                Globe<span className="text-orange-500">sprint</span>
              </span>
            </a>
            <p className="mt-5 max-w-md leading-7 text-gray-400">
              Discover new places, find your next adventure, and make every
              journey a story worth sharing.
            </p>
            <a
              href="#packages"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
            >
              Explore tour packages
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div>
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
              Explore
            </h2>
            <ul className="space-y-3">
              <li>
                <a
                  href="#destinations"
                  className="text-sm text-gray-400 transition-colors hover:text-orange-400"
                >
                  Destinations
                </a>
              </li>
              <li>
                <a
                  href="#packages"
                  className="text-sm text-gray-400 transition-colors hover:text-orange-400"
                >
                  Tour packages
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-sm text-gray-400 transition-colors hover:text-orange-400"
                >
                  About us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
              Let&apos;s plan your trip
            </h2>
            <p className="mb-4 text-sm leading-6 text-gray-400">
              Browse our handpicked tours and find the right escape for you.
            </p>
            <a
              href="#packages"
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400 transition-colors hover:text-orange-300"
            >
              Find a trip
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Globesprint. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 transition-colors hover:text-orange-400"
          >
            Back to top
            <FiArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer