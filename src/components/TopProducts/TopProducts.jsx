import React from "react";
import { FaStar } from "react-icons/fa";

import Img1 from "../../assets/shirt/shirt.png";
import Img2 from "../../assets/shirt/shirt2.png";
import Img3 from "../../assets/shirt/shirt3.png";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "Casual Wear",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
    img: Img2,
    title: "Printed Shirt",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    img: Img3,
    title: "Women Shirt",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

const TopProducts = ({ handleOrderPopup }) => {
  return (
    <section className="py-16">
      <div className="container">
        {/* Heading */}
        <div className="mb-20 text-center md:text-left">
          <p data-aos="fade-up" className="text-sm font-semibold text-primary">
            Top Rated Products
          </p>

          <h2
            data-aos="fade-up"
            className="mt-2 text-3xl font-bold sm:text-4xl"
          >
            Best Products
          </h2>

          <p
            data-aos="fade-up"
            className="mt-3 max-w-xl text-sm leading-6 text-gray-500 dark:text-gray-400"
          >
            Discover our most loved products with premium quality, stylish
            designs, and unbeatable comfort.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-20 sm:grid-cols-2 lg:grid-cols-3">
          {ProductsData.map((product) => (
            <div
              key={product.id}
              data-aos="zoom-in"
              className="group relative mx-auto flex max-w-sm flex-col rounded-2xl bg-white p-6 pt-16 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:bg-black/80 hover:text-white dark:bg-gray-800 dark:hover:bg-primary"
            >
              {/* Image */}
              <div className="absolute -top-14 left-1/2 -translate-x-1/2">
                <img
                  src={product.img}
                  alt={product.title}
                  className="h-36 w-36 object-contain transition duration-300 group-hover:scale-110 drop-shadow-xl"
                />
              </div>

              {/* Rating */}
              <div className="mt-10 flex justify-center gap-1 text-yellow-500">
                {[...Array(5)].map((_, index) => (
                  <FaStar key={index} />
                ))}
              </div>

              {/* Content */}
              <h3 className="mt-4 text-center text-xl font-bold">
                {product.title}
              </h3>

              <p className="mt-3 flex-1 text-center text-sm leading-6 text-gray-500 transition duration-300 group-hover:text-white dark:text-gray-300">
                {product.description}
              </p>

              {/* Button */}
              <button
                onClick={handleOrderPopup}
                className="mx-auto mt-6 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-2 font-medium text-white transition duration-300 hover:scale-105 group-hover:bg-white group-hover:bg-none group-hover:text-primary"
              >
                Order Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopProducts;
