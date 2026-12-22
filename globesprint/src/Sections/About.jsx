import { useEffect } from "react";
import about1 from "../assets/about1.webp";
import about2 from "../assets/about2.webp";
import { IoIosPricetags } from "react-icons/io";
import { FaGlobeAmericas } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);

  return (
    <div id="about" className="flex lg:flex-row flex-col justify-between items-center gap-15 lg:px-22 px-5 lg:py-22 py-20">
      {/* Left Section */}
      <div className="flex flex-col justify-center items-start">
        <img
          data-aos="zoom-in"
          data-aos-delay="100"
          src={about1}
          alt=""
          className="rounded-md aos-init aos-animate"
        />
        <img
          data-aos="slide-up"
          data-aos-delay="300"
          src={about2}
          alt=""
          className="rounded-md w-[40%] border-10 border-white -mt-37.5 -ml-7.5 -rotate-2 aos-init aos-animate"
        />
      </div>
      {/* Right Section */}

      <div className="flex flex-col gap-5">
        <h1
          data-aos="zoom-in"
          data-aos-delay="300"
          className="text-md text-gray-600 aos-init aos-animate"
        >
          About Us
        </h1>
        <h1
          data-aos="zoom-in"
          data-aos-delay="400"
          className="lg:text-5xl text-3xl font-fakhwang font-semibold text-black aos-init aos-animate"
        >
          Embark on a hilarious journey with our travel experts
        </h1>
        <p
          data-aos="zoom-in"
          data-aos-delay="500"
          className="text-gray-700 font-semibold aos-init"
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis,
          dignissimos!
        </p>
        <p
          data-aos="zoom-in"
          data-aos-delay="500"
          className="text-gray-500 aos-init"
        >
          Dolor tortor maximus rhoncus curae donec volutpat felis dapibus. Nisl
          dictumst parturient lorem eget ridiculus magna conubia lectus pede.
        </p>
        <hr className="w-full border-t border-gray-300" />
        <div
          data-aos="zoom-in"
          data-aos-delay="600"
          id="iconbox"
          className="w-full grid lg:grid-cols-2 grid-cols-1 justify-between items-center lg:gap-5 gap-10 aos-init"
        >
          <div
            id="left"
            className="flex lg:flex-row flex-col justify-between lg:items-center items-start gap-4"
          >
            <div
              id="icon"
              className="w-[20%] flex justify-center items-center bg-orange-600 hover:bg-black cursor-pointer p-4  rounded-md"
            >
             <FaGlobeAmericas className="text-3xl text-white" />
            </div>
            <div className="w-[80%] flex flex-col justify-center items-start gap-1">
              <h1 className="text-black text-xl font-medium">Best Destination</h1>
              <p className="text-sm text-gray-500">
                Efficitur condimentum massa libe.
              </p>
            </div>
          </div>
          <div
            id="right"
            className="flex lg:flex-row flex-col justify-between lg:items-center items-start gap-4"
          >
            <div
              id="icon"
              className="w-[20%] flex justify-center items-center bg-orange-600 hover:bg-black cursor-pointer p-4  rounded-md"
            >
             <IoIosPricetags className="text-3xl text-white" />
            </div>
            <div className="w-[80%] flex flex-col justify-center items-start gap-1">
              <h1 className="text-black text-xl font-medium">Affordable Price</h1>
              <p className="text-sm text-gray-500">
                Efficitur condimentum massa libe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
