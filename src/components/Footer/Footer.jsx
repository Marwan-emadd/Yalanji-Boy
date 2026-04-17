import React from "react";
import Styles from "./Footer.module.css";
import { Link } from "react-router-dom";
import logo from "../../assets/images/4f165e16-14a3-49ce-8034-4367e4edf7ee.jpg";

export default function Footer() {
  return (
    <>
      <footer className="bg-[#30261d]">
        <div className="flex flex-col md:flex-row justify-around items-center md:items-start">
          <div
            id="#desc_one"
            className="flex flex-col justify-start items-center gap-4 py-8 md:py-11 text-center"
          >
            <div
              id="logo_desc"
              className="flex justify-around items-center gap-3"
            >
              <img
                src={logo}
                className="w-15 h-15 border-2 border-[#30261d] object-cover rounded-full cursor-pointer"
                alt=""
              />
              <h2 className="text-white text-xl font-large">Yalanji Boy</h2>
            </div>
            <p className="px-6 md:pl-5 w-full md:w-70 text-white text-sm font-light opacity-70">
              Fresh, homemade stuffed grape leaves made with love and premium
              ingredients. Experience the authentic taste of tradition.
            </p>
          </div>

          <div
            id="#desc_two"
            className="flex flex-col justify-start items-center gap-3 py-6 md:p-10 md:pr-30 md:mt-5 text-center text-white"
          >
            <h2 className="text-xl font-large">Quick Links</h2>
            <Link
              to="/about"
              className="text-sm font-light opacity-70 hover:opacity-100"
            >
              About us
            </Link>
            <Link
              to="/menu"
              className="text-sm font-light opacity-70 hover:opacity-100"
            >
              Our Menu
            </Link>
            <Link
              to="/contact"
              className="text-sm font-light opacity-70 hover:opacity-100"
            >
              Contact us
            </Link>
          </div>

          <div
            id="#desc_three"
            className="flex flex-col justify-start items-center gap-3 py-6 md:p-10 md:mt-5 text-center text-white"
          >
            <h2 className="text-xl font-large">Order Now</h2>
            <Link
              to="/contact"
              className="text-sm font-light opacity-70 hover:opacity-100"
            >
              Whatsapp Order
            </Link>
            <Link
              to="/contact"
              className="text-sm font-light opacity-70 hover:opacity-100"
            >
              Call Us
            </Link>
            <Link
              to="/contact"
              className="text-sm font-light opacity-70 hover:opacity-100"
            >
              Instagram
            </Link>
          </div>
        </div>

        <hr className="border border-white opacity-20 mx-6 md:mx-20" />
        <p className="text-center text-white text-sm font-light opacity-60 py-4">
          © 2022 Yalanji Boy. All rights reserved.
        </p>
      </footer>
    </>
  );
}
