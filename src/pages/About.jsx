// const About = () => {
//   return (
//     <div className="container py-20">
//       <h1 className="text-4xl font-bold">About</h1>

//       <p className="mt-5 text-gray-600 dark:text-gray-300">
//         This is the About page.
//       </p>
//     </div>
//   );
// };

// export default About;

const About = () => {
  return (
    <section className="container py-16">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mb-6 text-4xl font-bold">About Shopsy</h1>

        <p className="text-gray-600 dark:text-gray-300 leading-8">
          Welcome to Shopsy, your one-stop destination for premium fashion,
          electronics, and lifestyle products. Our mission is to provide
          high-quality products at affordable prices while delivering an
          exceptional shopping experience.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        <div className="rounded-xl bg-gray-100 p-6 dark:bg-gray-800">
          <h2 className="mb-3 text-xl font-bold">Quality</h2>
          <p>We carefully select premium products for our customers.</p>
        </div>

        <div className="rounded-xl bg-gray-100 p-6 dark:bg-gray-800">
          <h2 className="mb-3 text-xl font-bold">Fast Delivery</h2>
          <p>Orders are shipped quickly and securely.</p>
        </div>

        <div className="rounded-xl bg-gray-100 p-6 dark:bg-gray-800">
          <h2 className="mb-3 text-xl font-bold">24/7 Support</h2>
          <p>Our support team is always available to help you.</p>
        </div>
      </div>
    </section>
  );
};

export default About;