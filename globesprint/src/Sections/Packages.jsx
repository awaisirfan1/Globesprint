import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; 
import { tourpackages } from '../export';
import { FaUser } from "react-icons/fa";
import { MdOutlineDateRange } from "react-icons/md";
import { FiArrowUpRight } from "react-icons/fi";

const Packages = () => {
   useEffect(() => {
      AOS.init({
        duration: 800,
        delay: 200,
        once: false,
      });
    }, []);
  return (
    <section id="packages" className="bg-white px-5 py-20 lg:px-22 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
              Find your next escape
            </p>
            <h2 className="font-fakhwang text-3xl font-semibold text-gray-900 md:text-5xl">
              Popular Tour Packages
            </h2>
            <p className="mt-4 text-gray-500">
              Handpicked journeys, unforgettable places, and great value for
              every kind of traveler.
            </p>
          </div>
          <a
            href="#destinations"
            className="inline-flex w-fit items-center gap-2 font-semibold text-orange-600 transition-colors hover:text-gray-900"
          >
            Explore destinations
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tourpackages.map((tour, index) => (
            <article
              key={tour.name}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-gray-800 shadow-sm">
                  <MdOutlineDateRange
                    aria-hidden="true"
                    className="text-base text-orange-600"
                  />
                  {tour.days}
                </span>
                <span className="absolute bottom-4 right-4 rounded-md bg-orange-600 px-4 py-2 text-sm font-semibold text-white shadow-sm">
                  {tour.price}
                  <span className="ml-1 font-normal text-orange-100">/ person</span>
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-fakhwang text-xl font-semibold text-gray-900">
                  {tour.name}
                </h3>
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500">
                  {tour.about}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="inline-flex items-center gap-2 text-sm text-gray-600">
                    <FaUser aria-hidden="true" className="text-orange-600" />
                    Up to {tour.pax} travelers
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-orange-600 transition-colors hover:text-gray-900"
                  >
                    {tour.btn}
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages