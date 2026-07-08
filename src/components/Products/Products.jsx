import React from "react";
import { FaStar } from "react-icons/fa6";

import Img1 from "../../assets/women/dollar-gill-aQnSD7EQ3Uw-unsplash.jpg";
import Img2 from "../../assets/women/hc-digital-7qCeFo19r24-unsplash.jpg";
import Img3 from "../../assets/women/garvit--KJecRpp-yI-unsplash.jpg";
import Img4 from "../../assets/women/alexander-london-KL8EGoKDNcQ-unsplash.jpg";
import Img5 from "../../assets/women/sammy-swae-8Ckj05B7LmM-unsplash.jpg";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "Women Ethnic",
    rating: 5.0,
    color: "White",
    aosDelay: "0",
  },
  {
    id: 2,
    img: Img2,
    title: "Women Western",
    rating: 4.5,
    color: "Red",
    aosDelay: "200",
  },
  {
    id: 3,
    img: Img3,
    title: "Goggles",
    rating: 4.7,
    color: "Brown",
    aosDelay: "400",
  },
  {
    id: 4,
    img: Img4,
    title: "Printed T-Shirt",
    rating: 4.4,
    color: "Yellow",
    aosDelay: "600",
  },
  {
    id: 5,
    img: Img5,
    title: "Fashion T-Shirt",
    rating: 4.5,
    color: "Pink",
    aosDelay: "800",
  },
];

const Products = () => {
  return (
    <section className="py-16">
      <div className="container">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-xl text-center">
          <p data-aos="fade-up" className="text-sm font-semibold text-primary">
            Top Selling Products
          </p>

          <h2
            data-aos="fade-up"
            className="mt-2 text-3xl font-bold sm:text-4xl"
          >
            Our Products
          </h2>

          <p
            data-aos="fade-up"
            className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400"
          >
            Discover our latest collection with premium quality products
            designed for comfort and style.
          </p>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {ProductsData.map((product) => (
            <div
              key={product.id}
              data-aos="fade-up"
              data-aos-delay={product.aosDelay}
              className="group overflow-hidden rounded-xl bg-white p-3 shadow transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:bg-gray-800"
            >
              <div className="overflow-hidden rounded-lg">
                <img
                  src={product.img}
                  alt={product.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="mt-4">
                <h3 className="font-semibold">{product.title}</h3>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {product.color}
                </p>

                <div className="mt-2 flex items-center gap-2">
                  <FaStar className="text-yellow-400" />
                  <span className="font-medium">{product.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-12 flex justify-center">
          <button className="rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3 font-semibold text-white transition duration-300 hover:scale-105">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;
