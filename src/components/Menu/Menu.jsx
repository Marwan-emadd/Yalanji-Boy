import React from "react";
import Styles from "./Menu.module.css";
import { motion } from "motion/react";
import img1 from "../../assets/images/1.jpg";
import img2 from "../../assets/images/2.jpg";
import img3 from "../../assets/images/3.jpg";

export default function Menu() {
  return (
    <>
      <section id="menu">
        <motion.div
          className="flex flex-col justify-around items-center text-center p-6 md:p-10 my-5 mx-auto w-[95%] md:w-[90%] gap-8 md:gap-10 text-[#5e421f]"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div id="menu_txt">
            <h2 className="text-3xl md:text-4xl font-large">Our Menu</h2>
            <p className="text-sm font-light my-4 mx-auto w-full md:w-[60%]">
              Choose from our selection of freshly made yalanji, available in
              different sizes to suit your needs.
            </p>
          </div>

          <div
            id="menu_items"
            className="flex flex-col md:flex-row justify-around items-center w-full md:w-[90%] gap-8 md:gap-12"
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
          </div>
        </motion.div>
      </section>
    </>
  );
}
