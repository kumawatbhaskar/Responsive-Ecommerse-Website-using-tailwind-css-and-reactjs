import React, { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";

const Popup = ({ orderPopup, setOrderPopup }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      form.name.trim() === "" ||
      form.email.trim() === "" ||
      form.address.trim() === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);

      setForm({
        name: "",
        email: "",
        address: "",
      });

      setOrderPopup(false);
    }, 2000);
  };

  if (!orderPopup) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-900">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Order Now</h2>

          <button onClick={() => setOrderPopup(false)}>
            <IoCloseOutline className="text-3xl hover:text-red-500" />
          </button>
        </div>

        {success ? (
          <div className="py-10 text-center">
            <div className="text-6xl">🎉</div>

            <h2 className="mt-4 text-2xl font-bold text-green-600">
              Order Placed Successfully!
            </h2>

            <p className="mt-2 text-gray-500">
              Thank you for shopping with us.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-full border border-gray-300 px-4 py-3 outline-none focus:border-primary dark:border-gray-600 dark:bg-gray-800"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-full border border-gray-300 px-4 py-3 outline-none focus:border-primary dark:border-gray-600 dark:bg-gray-800"
            />

            <textarea
              rows="4"
              name="address"
              placeholder="Delivery Address"
              value={form.address}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none resize-none focus:border-primary dark:border-gray-600 dark:bg-gray-800"
            />

            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-primary to-secondary py-3 font-semibold text-white transition hover:scale-105"
            >
              Place Order
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Popup;
