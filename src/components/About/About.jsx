import React from "react";
import Styles from "./About.module.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../../assets/images/4f165e16-14a3-49ce-8034-4367e4edf7ee.jpg";

export default function About() {
  return (
    <>
      <section className="text-[#5e421f]">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex flex-col justify-center items-center px-4">
            <img
              src={logo}
              className="mt-5 w-24 h-24 md:w-30 md:h-30 object-fit border-5 border-[#e7f0d7] object-cover rounded-full transition-transform duration-300 hover:scale-110 hover:brightness-90 hover:delay-30 z-10"
              alt=""
            />
            <h2 className="mt-3 text-3xl md:text-4xl">Our Story</h2>
            <p className="opacity-70 mt-2 text-sm md:text-base text-center">
              Bringing the authentic taste of homemade yalanji to your table.
            </p>
          </div>

          <div className="mt-10 md:mt-12 mx-auto w-[90%] md:w-[55%] text-left">
            <h2 className="text-xl md:text-2xl">Who We Are</h2>
            <p className="mt-4 opacity-70 text-sm md:text-base">
              Yalanji Boy started from a simple love for traditional homemade
              food. Growing up, stuffed grape leaves (yalanji) were always a
              special treat— carefully prepared with fresh ingredients and
              shared with family and friends. We wanted to bring that same
              authentic experience to everyone.
            </p>
          </div>

          <div className="mt-10 md:mt-12 mx-auto w-[90%] md:w-[55%] text-left">
            <h2 className="text-xl md:text-2xl">Our Ingredients</h2>
            <p className="mt-4 opacity-70 text-sm md:text-base">
              Every batch of our yalanji is made with the finest ingredients:
            </p>
            <ul className="px-4 mt-4 list-disc">
              <li className="mt-2 opacity-65 text-sm md:text-base">
                Premium grape leaves, carefully selected for tenderness
              </li>
              <li className="mt-2 opacity-65 text-sm md:text-base">
                Aromatic short-grain rice with herbs and spices
              </li>
              <li className="mt-2 opacity-65 text-sm md:text-base">
                Fresh tomatoes, onions, and parsley
              </li>
              <li className="mt-2 opacity-65 text-sm md:text-base">
                Extra virgin olive oil for that authentic Mediterranean taste
              </li>
              <li className="mt-2 opacity-65 text-sm md:text-base">
                Fresh lemon juice for the perfect finishing touch
              </li>
            </ul>
          </div>

          <div className="mt-10 md:mt-12 mx-auto w-[90%] md:w-[55%] text-left">
            <h2 className="text-xl md:text-2xl">Our Promise</h2>
            <p className="mt-4 opacity-70 text-sm md:text-base">
              Whether you're craving a quick snack, planning a gathering, or
              looking for authentic homemade food, Yalanji Boy is here to
              deliver. We promise quality, freshness, and the true taste of
              tradition in every order.
            </p>
          </div>

          <div className="mt-10 md:mt-12 mb-12 pt-5 mx-auto w-[90%] md:w-[50%] text-center text-white bg-[#5e783a] border rounded-3xl">
            <h2 className="pt-5 text-xl md:text-2xl">Ready to Try?</h2>
            <p className="pt-5 text-sm md:text-base px-4">
              Experience the authentic taste of homemade yalanji today.
            </p>
            <button
              className="text-sm font-large border-2 bg-white text-[#5e783a] rounded-4xl w-40 md:w-45 h-12 md:h-15 my-8
            transition-all duration-300 hover:bg-[#5e783a] hover:text-white cursor-pointer"
            >
              <Link to="/menu">View Full Menu</Link>
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
