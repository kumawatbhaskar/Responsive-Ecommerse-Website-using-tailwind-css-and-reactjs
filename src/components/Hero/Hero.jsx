import React from "react";
import Slider from "react-slick";

import Image1 from "../../assets/hero/women.png";
import Image2 from "../../assets/hero/shopping.png";
import Image3 from "../../assets/hero/sale.png";

const ImageList = [
  {
    id: 1,
    img: Image1,
    title: "Upto 50% Off on All Men's Wear",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
    img: Image2,
    title: "30% Off on All Women's Wear",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    img: Image3,
    title: "70% Off on All Products",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

const Hero = ({ handleOrderPopup }) => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  return (
    <section className="relative overflow-hidden bg-gray-100 dark:bg-gray-950 dark:text-white duration-300">
      {/* Background Shape */}
      <div className="absolute right-[-200px] top-[-220px] h-[450px] w-[450px] rounded-[3rem] bg-primary/30 rotate-45 md:right-[-120px] md:top-[-180px] md:h-[650px] md:w-[650px] -z-10" />

      <div className="container min-h-[600px] md:min-h-[700px] flex items-center">
        <Slider {...settings} className="w-full">
          {ImageList.map((data) => (
            <div key={data.id}>
              <div className="grid grid-cols-1 items-center gap-10 py-12 md:grid-cols-2">
                {/* Text */}
                <div className="order-2 flex flex-col justify-center text-center md:order-1 md:text-left">
                  <h1
                    data-aos="zoom-out"
                    data-aos-duration="500"
                    className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
                  >
                    {data.title}
                  </h1>

                  <p
                    data-aos="fade-up"
                    data-aos-delay="100"
                    className="mt-6 text-gray-600 dark:text-gray-300 text-sm leading-7 sm:text-base"
                  >
                    {data.description}
                  </p>

                  <div data-aos="fade-up" data-aos-delay="300" className="mt-8">
                    <button
                      onClick={handleOrderPopup}
                      className="rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3 font-semibold text-white shadow-lg transition duration-300 hover:scale-105"
                    >
                      Order Now
                    </button>
                  </div>
                </div>

                {/* Image */}
                <div className="order-1 flex justify-center md:order-2">
                  <img
                    data-aos="zoom-in"
                    src={data.img}
                    alt={data.title}
                    className="w-[240px] sm:w-[320px] md:w-[420px] lg:w-[500px] h-auto object-contain transition duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Hero;
