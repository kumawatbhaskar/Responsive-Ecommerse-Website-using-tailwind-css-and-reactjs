import React from "react";
import BannerImg from "../../assets/women/bruno-guerrero-hYZZ3JwmM0o-unsplash.jpg";
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";

const Banner = () => {
  return (
    <section className="py-12 sm:py-16">
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          {/* Image Section */}
          <div data-aos="zoom-in" className="flex justify-center">
            <img
              src={BannerImg}
              alt="Winter Sale"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg h-auto rounded-xl object-cover shadow-2xl"
            />
          </div>

          {/* Text Section */}
          <div className="flex flex-col justify-center gap-6 text-center md:text-left">
            <h1
              data-aos="fade-up"
              className="text-3xl font-bold sm:text-4xl lg:text-5xl"
            >
              Winter Sale upto 50% Off
            </h1>

            <p
              data-aos="fade-up"
              className="leading-7 text-gray-600 dark:text-gray-300"
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque
              reiciendis inventore iste ratione ex alias quis magni at optio
              impedit.
            </p>

            <div className="space-y-4">
              <div data-aos="fade-up" className="flex items-center gap-4">
                <GrSecure className="h-12 w-12 rounded-full bg-violet-100 p-3 text-4xl shadow dark:bg-violet-400" />
                <p className="font-medium">Quality Products</p>
              </div>

              <div data-aos="fade-up" className="flex items-center gap-4">
                <IoFastFood className="h-12 w-12 rounded-full bg-orange-100 p-3 text-4xl shadow dark:bg-orange-400" />
                <p className="font-medium">Fast Delivery</p>
              </div>

              <div data-aos="fade-up" className="flex items-center gap-4">
                <GiFoodTruck className="h-12 w-12 rounded-full bg-green-100 p-3 text-4xl shadow dark:bg-green-400" />
                <p className="font-medium">Easy Payment Method</p>
              </div>

              <div data-aos="fade-up" className="flex items-center gap-4">
                <GiFoodTruck className="h-12 w-12 rounded-full bg-yellow-100 p-3 text-4xl shadow dark:bg-yellow-400" />
                <p className="font-medium">Get Offers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
