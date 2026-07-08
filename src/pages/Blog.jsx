// const Blog = () => {
//   return (
//     <div className="container py-20">
//       <h1 className="text-4xl font-bold">Blog</h1>

//       <p className="mt-5 text-gray-600 dark:text-gray-300">
//         This is the Blog page.
//       </p>
//     </div>
//   );
// };

// export default Blog;

const Blog = () => {
  const blogs = [
    {
      id: 1,
      title: "Top Fashion Trends in 2026",
      description: "Discover the latest styles and fashion trends.",
    },
    {
      id: 2,
      title: "How to Choose the Perfect Outfit",
      description: "Simple tips for every occasion.",
    },
    {
      id: 3,
      title: "Shopping Guide",
      description: "Everything you need to know before buying.",
    },
  ];

  return (
    <section className="container py-16">
      <h1 className="mb-12 text-center text-4xl font-bold">Latest Blogs</h1>

      <div className="grid gap-8 md:grid-cols-3">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="rounded-xl bg-gray-100 p-6 shadow dark:bg-gray-800"
          >
            <h2 className="mb-4 text-2xl font-bold">{blog.title}</h2>

            <p className="text-gray-600 dark:text-gray-300">
              {blog.description}
            </p>

            {/* <button className="mt-5 text-primary font-semibold">
              Read More →
            </button> */}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;
