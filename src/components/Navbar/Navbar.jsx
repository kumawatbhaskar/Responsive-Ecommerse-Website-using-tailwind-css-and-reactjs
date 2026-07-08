import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import Logo from "../../assets/women/logo.png";
import DarkMode from "./DarkMode";


import { IoMdSearch, IoMdMenu, IoMdClose } from "react-icons/io";
import { FaCartShopping, FaCaretDown } from "react-icons/fa6";

const Menu = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Contact",
    path: "/contact",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
];

const DropdownLinks = [
  { id: 1, name: "Trending Products", link: "/#" },
  { id: 2, name: "Best Selling", link: "/#" },
  { id: 3, name: "Top Rated", link: "/#" },
];

const Navbar = ({ handleOrderPopup }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md duration-300 dark:bg-gray-900 dark:text-white">
      {/* Top Navbar */}
      <div className="bg-primary/40">
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <img src={Logo} alt="Logo" className="w-10" />
            <span className="text-2xl font-bold">Shopsy</span>
          </a>

          {/* Desktop Search */}
          <div className="hidden items-center gap-4 md:flex">
            <div className="group relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-48 rounded-full border border-gray-300 bg-white px-4 py-2 outline-none transition-all duration-300 group-hover:w-72 focus:border-primary dark:border-gray-600 dark:bg-gray-800"
              />

              <IoMdSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-hover:text-primary" />
            </div>

            <button
              onClick={handleOrderPopup}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2 text-white transition hover:scale-105"
            >
              <span className="hidden lg:block">Order</span>

              <FaCartShopping />
            </button>

            <DarkMode />
          </div>

          {/* Mobile Right Side */}
          <div className="flex items-center gap-3 md:hidden">
            <DarkMode />

            <button
              onClick={handleOrderPopup}
              className="rounded-full bg-gradient-to-r from-primary to-secondary p-2 text-white"
            >
              <FaCartShopping />
            </button>

            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <IoMdClose size={28} /> : <IoMdMenu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Menu */}
      <nav className="hidden justify-center py-3 md:flex">
        <ul className="flex items-center gap-8">
          {Menu.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `transition duration-200 hover:text-primary ${
                    isActive ? "text-primary font-semibold" : ""
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}

          <li className="group relative">
            <button className="flex items-center gap-1">
              Trending Products
              <FaCaretDown className="transition group-hover:rotate-180" />
            </button>

            <div className="absolute left-0 top-8 hidden w-52 rounded-lg bg-white p-2 text-black shadow-lg group-hover:block">
              {DropdownLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  className="block rounded-md px-3 py-2 hover:bg-primary/20"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </li>
        </ul>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t bg-white dark:border-gray-700 dark:bg-gray-900 md:hidden">
          <div className="container py-5">
            <div className="relative mb-5">
              <input
                type="text"
                placeholder="Search..."
                className="w-full rounded-full border border-gray-300 px-4 py-2 pr-10 outline-none dark:border-gray-600 dark:bg-gray-800"
              />

              <IoMdSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>

            <ul className="space-y-4">
              {Menu.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block transition duration-200 hover:text-primary ${
                        isActive ? "text-primary font-semibold" : ""
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}

              <li className="border-t pt-4 font-semibold">Trending Products</li>

              {DropdownLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.link}
                    className="block pl-4 text-gray-600 hover:text-primary dark:text-gray-300"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
