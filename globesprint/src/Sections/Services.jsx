import service1 from "../assets/service1.webp";
import service2 from "../assets/service2.webp";
import service3 from "../assets/service3.webp";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaPlay } from "react-icons/fa";

const Services = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);
  return (
    <div id="destinations" className="w-full bg-gray-200 lg:px-22 px-5 lg:py-22 py-20 flex flex-col justify-between lg:items-center items-left gap-5">
      <h1
        data-aos="zoom-in"
        data-aos-delay="100"
        className="lg:text-5xl text-3xl font-fakhwang font-semibold text-black aos-init aos-animate"
      >
        Discover Your Next Dream Destination
      </h1>
      <p
        data-aos="slide-up"
        data-aos-delay="200"
        className="text-gray-500 lg:w-[60%] w-full lg:text-center text-left aos-init aos-animate"
      >
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repellendus
        illum iure doloribus. Id, aspernatur? Nulla aliquam veniam in ea cumque.
      </p>
      <hr
        data-aos="zoom-in"
        data-aos-delay="300"
        className="lg:w-[7%] w-[20%] border-2 border-orange-600 aos-init"
      />
      {/* services grid here */}
      <div
        data-aos="zoom-in"
        data-aos-delay="400"
        id="first-row"
        className="w-full flex lg:flex-row flex-col justify-between items-center gap-5 mt-5"
      >
        {/* Left Section - 2 cards */}
        <div id="left" className="lg:w-[50%] w-full flex lg:flex-col flex-col justify-between items-center gap-5">
          <div
            style={{ backgroundImage: `url(${service1})` }}
            className="relative bg-cover bg-center w-full h-87.5
             rounded-md p-8 flex justify-center items-end"
          >
            <div className="absolute rounded-md inset-0 bg-linear
            -to-t from-black/60 via-black/40 to-white/10"></div>
            <div className="relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3">
              <div className="lg:w-[80%] w-full">
                <h1 className="text-white text-2xl font-semibold">Padar Island</h1>
                <p className="text-white text-lg">Indonesia</p>
              </div>
              <div className="w-[20%] bg-white rounded-full flex justify-center items-center p-3">
                <FaPlay className="lg:text-2xl text-xl" />
              </div>
            </div>
          </div>

          <div
            style={{ backgroundImage: `url(${service2})` }}
            className="relative bg-cover bg-center w-full h-87.5
             rounded-md p-8 flex justify-center items-end"
          >
            <div className="absolute rounded-md inset-0 bg-linear
            -to-t from-black/60 via-black/40 to-white/10"></div>
            <div className="relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3">
              <div className="lg:w-[80%] w-full">
                <h1 className="text-white text-2xl font-semibold">Padar Island</h1>
                <p className="text-white text-lg">Indonesia</p>
              </div>
              <div className="w-[20%] bg-white rounded-full flex justify-center items-center p-3">
                <FaPlay className="lg:text-2xl text-xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - 1 card */}
        <div id="right" className="lg:w-[50%] w-full">
          <div
            style={{ backgroundImage: `url(${service3})` }}
            className="relative bg-cover bg-center w-full h-87.5
             rounded-md p-8 flex justify-center items-end"
          >
            <div className="absolute rounded-md inset-0 bg-linear
            -to-t from-black/60 via-black/40 to-white/10"></div>
            <div className="relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3">
              <div className="lg:w-[80%] w-full">
                <h1 className="text-white text-2xl font-semibold">Padar Island</h1>
                <p className="text-white text-lg">Indonesia</p>
              </div>
              <div className="lg:w-[10%] w-[20%] bg-white rounded-full flex justify-center items-center p-4">
                <FaPlay className="lg:text-2xl text-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
