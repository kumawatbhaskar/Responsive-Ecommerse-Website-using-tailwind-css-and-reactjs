import React from "react";
import { NavLink } from "react-router-dom";
import footerLogo from "../../assets/women/logo.png";
import Banner from "../../assets/website/footer-pattern.jpg";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";

const footerStyle = {
  backgroundImage: `url(${Banner})`,
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
};

const FooterLinks = [
  {
    title: "Home",
    link: "/",
  },
  {
    title: "About",
    link: "/about",
  },
  {
    title: "Contact",
    link: "/contact",
  },
  {
    title: "Blog",
    link: "/blog",
  },
];

const Footer = () => {
  return (
    <footer style={footerStyle} className="text-white">
      <div className="bg-black/40">
        <div className="container py-12">
          <div data-aos="zoom-in" className="grid gap-10 md:grid-cols-3">
            {/* Company Details */}
            <div>
              <div className="mb-5 flex items-center gap-3">
                <img src={footerLogo} alt="Shopsy Logo" className="w-12" />
                <h1 className="text-2xl font-bold sm:text-3xl">Shopsy</h1>
              </div>

              <p className="leading-7 text-gray-200">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum in
                beatae ea recusandae blanditiis veritatis.
              </p>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-2">
              {/* Important Links */}
              <div>
                <h2 className="mb-5 text-xl font-semibold">Important Links</h2>

                <ul className="space-y-3">
                  {FooterLinks.map((link) => (
                    <li key={link.title}>
                      <NavLink
                        to={link.link}
                        className={({ isActive }) =>
                          `text-gray-200 transition duration-300 hover:text-primary hover:pl-2 ${
                            isActive ? "text-primary font-semibold" : ""
                          }`
                        }
                      >
                        {link.title}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Other Links */}
              <div>
                <h2 className="mb-5 text-xl font-semibold">Links</h2>

                <ul className="space-y-3">
                  {FooterLinks.map((link) => (
                    <li key={link.title}>
                      <NavLink
                        to={link.link}
                        className={({ isActive }) =>
                          `text-gray-200 transition duration-300 hover:text-primary hover:pl-2 ${
                            isActive ? "text-primary font-semibold" : ""
                          }`
                        }
                      >
                        {link.title}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <div className="mb-6 flex gap-4">
                 
                  <a href="#" className="transition hover:text-primary">
                    <FaFacebook size={28} />
                  </a>

                  <a href="#" className="transition hover:text-primary">
                    <FaLinkedin size={28} />
                  </a>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <FaLocationArrow className="text-primary" />
                    <p>Noida, Uttar Pradesh</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaMobileAlt className="text-primary" />
                    <p>+91 123456789</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="mt-10 border-t border-white/20 pt-6 text-center text-sm text-gray-300">
            © {new Date().getFullYear()} Shopsy. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
