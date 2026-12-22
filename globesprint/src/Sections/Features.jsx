
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { features } from "../export";

const Features = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);

  return (
    <section className="bg-gray-100 px-5 py-20 lg:px-22 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div
          data-aos="fade-up"
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
            Travel with confidence
          </p>
          <h2 className="font-fakhwang text-3xl font-semibold text-gray-900 md:text-5xl">
            Why Travel With Globesprint?
          </h2>
          <p className="mt-4 leading-7 text-gray-500">
            From planning your trip to coming home with great memories, our
            team is here to make every step feel easy.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, name, about }, index) => (
            <article
              key={name}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="group rounded-xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-orange-50 transition-colors group-hover:bg-orange-600">
                <Icon
                  aria-hidden="true"
                  className="text-2xl text-orange-600 transition-colors group-hover:text-white"
                />
              </div>
              <h3 className="font-fakhwang text-xl font-semibold text-gray-900">
                {name}
              </h3>
              <p className="mt-3 leading-7 text-gray-500">{about}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features