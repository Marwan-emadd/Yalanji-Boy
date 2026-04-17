import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import logo from "../../assets/images/4f165e16-14a3-49ce-8034-4367e4edf7ee.jpg";
import main from "../../assets/images/main.jpg";
import img1 from "../../assets/images/1.jpg";
import img2 from "../../assets/images/2.jpg";
import img3 from "../../assets/images/3.jpg";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section id="hero_sec">
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={logo}
            className="absolute w-16 h-16 md:w-22 md:h-22 top-6 left-4 md:top-43 md:left-20 border-4 md:border-5 border-[#e7f0d7] object-cover rounded-full transition-transform duration-300 hover:scale-110 hover:brightness-90 z-10"
            alt="Yalanji Boy Logo"
          />

          <img
            src={main}
            alt="Yalanji Boy Hero Image"
            className="w-full h-[75vh] md:h-screen object-cover brightness-65"
          />

          <div className="description">
            <h2 className="absolute top-1/3 md:top-70 left-4 md:left-20 text-white text-3xl md:text-5xl font-bold opacity-80 leading-tight">
              Fresh Homemade <span className="block">Yalanji</span>
            </h2>
            <p className="absolute top-[55%] mt-2 md:top-100 left-4 md:left-22 max-w-xs md:max-w-md text-sm md:text-lg text-white font-large opacity-90">
              Authentic stuffed grape leaves made with love, premium
              ingredients, and traditional recipes passed down through
              generations.
            </p>
          </div>

          <div className="btn_section flex">
            <button className="absolute w-28 md:w-35 h-10 md:h-12 top-[78%] md:top-130 left-3 md:left-21 bg-[#5e783a] text-white text-xs md:text-sm rounded-3xl opacity-90 hover:opacity-70 cursor-pointer transition-all duration-300">
              <Link to="/menu">Order Now</Link>
            </button>
            <button className="absolute w-24 md:w-31 h-10 md:h-12 top-[78%] md:top-130 left-36 md:left-60 bg-[#f2f7f4] text-black text-xs md:text-sm opacity-90 hover:opacity-70 rounded-3xl cursor-pointer transition-all duration-300">
              <Link to="/about">Our Story</Link>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section
        id="Features"
        className="flex flex-col md:flex-row justify-around items-center p-6 md:p-10 my-10 md:my-30 mx-4 md:mx-10 w-[90%] gap-8 md:gap-10 text-center text-[#5e421f]"
      >
        <motion.div
          id="f1"
          className="w-full md:w-[30%] flex flex-col justify-center items-center gap-4"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <svg
            data-name="Layer 1"
            className="w-15 h-15 bg-[#e6ecdb] rounded-full"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 128 128"
          >
            <path d="M62.75 91.558V107.5a1.25 1.25 0 0 0 2.5 0V66.8l10.843-9.9a1.25 1.25 0 1 0-1.686-1.846l-9.157 8.362V23.532c6.508 6.724 25.833 28.076 25.833 44.5 0 8.916-7.273 16.9-18.1 19.863a1.25 1.25 0 1 0 .66 2.411c11.927-3.266 19.94-12.218 19.94-22.274 0-20.7-27.546-47.312-28.719-48.434a1.249 1.249 0 0 0-1.729 0c-1.173 1.122-28.719 27.73-28.719 48.435.001 12.651 12.6 23.001 28.334 23.525zm0-68.026v26.19l-9.157-8.364a1.25 1.25 0 1 0-1.686 1.842l10.843 9.9v23.623l-9.157-8.364a1.25 1.25 0 1 0-1.686 1.841l10.843 9.9v8.951c-14.355-.51-25.833-9.745-25.833-21.027 0-16.408 19.326-37.765 25.833-44.491z" />
          </svg>
          <h2 className="text-lg font-large">Fresh Ingredients</h2>
          <p className="text-sm font-light">
            Premium grape leaves, aromatic herbs, and the finest olive oil in
            every bite.
          </p>
        </motion.div>

        <motion.div
          id="f2"
          className="w-full md:w-[30%] flex flex-col justify-center items-center gap-4"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 200 200"
            className="w-15 h-15 bg-[#e6ecdb] rounded-full"
            xmlSpace="preserve"
          >
            <path
              fill="#282828"
              d="M100.832 141.398c-1.4 0-2.8-.6-3.8-1.6l-37.2-37.2c-.8-.8-.8-2 0-2.8.8-.8 2-.8 2.8 0l37.2 37.2c.5.5 1.4.5 2 0l37.2-37.2c.8-.8 2-.8 2.8 0 .8.8.8 2 0 2.8l-37.2 37.2c-1 1-2.4 1.6-3.8 1.6zM54.832 86.998c-1.1 0-2-.9-2-2 0-14.9 12.1-27 27-27 8.7 0 17 4.3 22 11.4.6.9.4 2.2-.5 2.8s-2.1.4-2.8-.5c-4.2-6.1-11.3-9.7-18.7-9.7-12.7 0-23 10.3-23 23 0 1.1-.9 2-2 2z"
            />
            <path
              fill="#282828"
              d="M145.832 86.998c-1.1 0-2-.9-2-2 0-12.7-10.3-23-23-23-7.4 0-14.5 3.6-18.8 9.7-.6.9-1.9 1.1-2.8.5-.9-.6-1.1-1.9-.5-2.8 5.1-7.1 13.3-11.4 22.1-11.4 14.9 0 27 12.1 27 27 0 1.1-.9 2-2 2z"
            />
          </svg>
          <h2 className="text-lg font-large">Made with Love</h2>
          <p className="text-sm font-light">
            Handcrafted with care using traditional family recipes from
            generations.
          </p>
        </motion.div>

        <motion.div
          id="f3"
          className="w-full md:w-[30%] flex flex-col justify-center items-center gap-4"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <svg
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            className="w-15 h-15 bg-[#e6ecdb] rounded-full"
            viewBox="0 0 128 128"
          >
            <path d="M54.918 104.76a41.749 41.749 0 0 1 6.248-82.4l-4.621 5.324a1.25 1.25 0 1 0 1.888 1.639l6.511-7.5a1.25 1.25 0 0 0-.055-1.7l-6.511-6.579A1.25 1.25 0 1 0 56.6 15.3l4.507 4.554a44.249 44.249 0 0 0-6.73 87.345 1.235 1.235 0 0 0 .271.03 1.25 1.25 0 0 0 .27-2.471zM108.25 64a44.5 44.5 0 0 0-34.7-43.217 1.25 1.25 0 0 0-.537 2.441 41.749 41.749 0 0 1-6.048 82.409l4.25-4.294a1.25 1.25 0 1 0-1.777-1.759l-6.511 6.579a1.251 1.251 0 0 0 .005 1.764l6.511 6.5a1.25 1.25 0 0 0 1.767-1.769l-4.5-4.494A44.3 44.3 0 0 0 108.25 64z" />
          </svg>
          <h2 className="text-lg font-large">Fresh Daily</h2>
          <p className="text-sm font-light">
            Prepared fresh every day to ensure the best taste and quality.
          </p>
        </motion.div>
      </section>

      {/* Menu Section */}
      <section
        id="menu"
        className="flex flex-col justify-around items-center text-center p-6 md:p-10 my-10 md:my-30 mx-4 md:mx-10 w-[90%] gap-8 md:gap-10 text-[#5e421f]"
      >
        <motion.div
          id="menu_txt"
          className="mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl font-large">Our Menu</h2>
          <p className="text-sm font-light my-4 mx-auto w-full md:w-[60%]">
            Choose from our selection of freshly made yalanji, available in
            different sizes to suit your needs.
          </p>
        </motion.div>

        <motion.div
          id="menu_items"
          className="flex flex-col md:flex-row justify-around items-center w-full md:w-[90%] gap-8 md:gap-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div id="item1" className="w-full md:w-auto">
            <img
              src={img1}
              className="w-full md:w-auto rounded-xl transition-transform duration-300 hover:scale-105"
              alt=""
            />
            <h2 className="text-xl font-large my-4">Yalanji Cup</h2>
            <p className="text-sm font-light my-4">~8-12 pieces</p>
            <span className="text-md font-bold text-[#5e783a] cursor-pointer">
              From 100LE
            </span>
          </div>

          <div id="item2" className="w-full md:w-auto">
            <img
              src={img2}
              className="w-full md:w-auto rounded-xl transition-transform duration-300 hover:scale-105"
              alt=""
            />
            <h2 className="text-xl font-large my-4">Yalanji 0.5KG</h2>
            <p className="text-sm font-light my-4">~25-30 pieces</p>
            <span className="text-md font-bold text-[#5e783a] cursor-pointer">
              From 200LE
            </span>
          </div>

          <div id="item3" className="w-full md:w-auto">
            <img
              src={img3}
              className="w-full md:w-auto rounded-xl transition-transform duration-300 hover:scale-105"
              alt=""
            />
            <h2 className="text-xl font-large my-4">Yalanji 1KG</h2>
            <p className="text-sm font-light my-4">~50-55 pieces</p>
            <span className="text-md font-bold text-[#5e783a] cursor-pointer">
              From 300LE
            </span>
          </div>
        </motion.div>

        <button className="text-md font-large border-2 bg-white text-[#5e783a] rounded-4xl w-48 md:w-55 h-12 md:h-15 my-4 transition-all duration-300 hover:bg-[#5e783a] hover:text-white cursor-pointer">
          <Link to="/menu">View Full Menu</Link>
        </button>
      </section>

      {/* Custom Order Section */}
      <section>
        <div></div>
        <div
          id="custom_order"
          className="flex flex-col justify-between items-center text-center text-white bg-[#5e783a] px-6 md:px-0"
        >
          <motion.h2
            className="text-2xl md:text-3xl font-large mt-12 md:mt-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Custom Orders Welcome!
          </motion.h2>
          <motion.p
            className="text-sm font-light mt-4 w-full max-w-sm md:w-87"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Need a larger quantity for an event or gathering? Contact us for
            custom orders tailored to your needs.
          </motion.p>
          <motion.button
            className="text-md font-large border-2 bg-white text-[#5e783a] rounded-4xl w-48 md:w-55 h-12 md:h-15 my-7 transition-all duration-300 hover:bg-[#5e783a] hover:text-white cursor-pointer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Get in Touch
          </motion.button>
        </div>
      </section>
    </>
  );
}
