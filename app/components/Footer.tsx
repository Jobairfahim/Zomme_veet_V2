"use client";
import React from "react";
import {
  FaPaw,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-emerald-500 text-black pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2">
              {/* <FaPaw className="text-primary text-2xl" /> */}
              <img
                src="https://i.postimg.cc/GtqPWQt4/image-2483.png"
                alt="Zoomie Vet"
                style={{ width: "141px", height: "128px", opacity: 1 }}
              />
            </div>
            <p className="text-black mb-6">
              Zoomie Vet is a modern, cloud-powered veterinary telemedicine
              platform designed to make expert pet care accessible, convenient,
              and stress-free for pet owners everywhere.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-black hover:text-white transition-colors"
              >
                <FaInstagram className="text-xl" />
              </a>
              <a
                href="#"
                className="text-black hover:text-white transition-colors"
              >
                <FaFacebook className="text-xl" />
              </a>
              <a
                href="#"
                className="text-black hover:text-white transition-colors"
              >
                <FaLinkedin className="text-xl" />
              </a>
              <a
                href="#"
                className="text-black hover:text-white transition-colors"
              >
                <FaTwitter className="text-xl" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-black hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-black hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-black hover:text-white transition-colors"
                >
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className="text-black hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-black hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center md:text-left mb-4 md:mb-0">
          <p className="text-black">
            © ZOOMIE VET {new Date().getFullYear()}. All rights reserved.
          </p>
        </div>

        {/* Right side: links */}
        <div className="text-center md:text-right">
          <ul className="flex flex-wrap justify-center md:justify-end space-x-4">
            <li>
              <a
                href="#"
                className="text-black hover:text-primary transition-colors"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-black hover:text-primary transition-colors"
              >
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
