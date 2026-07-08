import React from "react";
import Slider from "react-slick";

const TestimonialData = [
  {
    id: 1,
    name: "Victor",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Satya Nadella",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Virat Kohli",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
    img: "https://picsum.photos/104/104",
  },
  {
    id: 4,
    name: "Sachin Tendulkar",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
    img: "https://picsum.photos/103/103",
  },
];

const Testimonials = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2500,
    cssEase: "ease",
    pauseOnHover: true,
    pauseOnFocus: true,
    slidesToScroll: 1,

    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="py-16">
      <div className="container">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-xl text-center">
          <p data-aos="fade-up" className="text-sm font-semibold text-primary">
            What Our Customers Say
          </p>

          <h2
            data-aos="fade-up"
            className="mt-2 text-3xl font-bold sm:text-4xl"
          >
            Testimonials
          </h2>

          <p
            data-aos="fade-up"
            className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400"
          >
            Read what our happy customers have to say about our products and
            services.
          </p>
        </div>

        {/* Slider */}
        <div data-aos="zoom-in">
          <Slider {...settings}>
            {TestimonialData.map((item) => (
              <div key={item.id} className="px-3 py-5">
                <div className="relative flex h-full min-h-[320px] flex-col items-center rounded-2xl bg-primary/10 p-8 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800">
                  {/* Quote */}
                  <span className="absolute right-6 top-2 text-7xl font-serif text-black/10 dark:text-white/10">
                    ❝
                  </span>

                  {/* Image */}
                  <img
                    src={item.img}
                    alt={item.name}
                    className="mb-5 h-20 w-20 rounded-full object-cover ring-4 ring-primary/20"
                  />

                  {/* Review */}
                  <p className="flex-1 text-sm leading-7 text-gray-600 dark:text-gray-300">
                    {item.text}
                  </p>

                  {/* Name */}
                  <h3 className="mt-6 text-xl font-bold">{item.name}</h3>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
