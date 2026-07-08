// const Contact = () => {
//   return (
//     <div className="container py-20">
//       <h1 className="text-4xl font-bold">Contact</h1>

//       <p className="mt-5 text-gray-600 dark:text-gray-300">
//         This is the Contact page.
//       </p>
//     </div>
//   );
// };

// export default Contact;


const Contact = () => {
  return (
    <section className="container py-16">
      <h1 className="mb-10 text-center text-4xl font-bold">Contact Us</h1>

      <div className="mx-auto max-w-2xl rounded-xl bg-gray-100 p-8 shadow dark:bg-gray-800">
        <form className="space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full rounded-lg border p-3 dark:bg-gray-900"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-lg border p-3 dark:bg-gray-900"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full rounded-lg border p-3 dark:bg-gray-900"
          />

          <button className="rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3 text-white">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
