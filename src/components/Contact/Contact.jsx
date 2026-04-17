import React from 'react'
import Styles from './Contact.module.css'
import { motion } from 'motion/react'

export default function Contact() {
  return <>
    <section className='w-[90%] md:w-[80%] mx-auto text-[#5e421f]'>

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}>

        <div className='text-center mt-10 md:mt-15'>
          <h2 className='text-3xl md:text-5xl'>Contact us</h2>
          <p className='mt-3 opacity-60 text-sm md:text-base px-4 md:px-0'>Ready to order? Have questions? We'd love to hear from you!</p>
        </div>

        <div id='#container' className='grid grid-cols-1 md:grid-cols-2 grid-rows-auto md:grid-rows-3 gap-5 mt-10 md:mt-15 mb-10'>

          <div className='p-7 text-white md:row-span-2 bg-[#5e783a] border rounded-2xl'>
            <h3 className='text-xl'>Order Now</h3>
            <p className='mt-3 text-sm'>The fastest way to order is through WhatsApp. Click below to start your order!</p>
            <hr className='my-5' />
            <p className='mt-3 cursor-pointer'><i className="fa-solid fa-phone"></i> +20 1155 5992668 </p>
            <p className='mt-2 cursor-pointer'><i className="fa-brands fa-instagram"></i> YalanjiBoy</p>
          </div>

          <div className='p-7 text-[#30261d] bg-[#f1eee4] border-white rounded-2xl'>
            <h3 className='text-xl'>Order Hours</h3>
            <p className='mt-3 text-sm opacity-70'>Monday - Friday: 10am - 8pm</p>
            <p className='mt-3 text-sm opacity-70'>Saturday: 10am - 6pm</p>
            <p className='mt-3 text-sm opacity-70'>Sunday: 10am - 6pm</p>
          </div>

          <div className='p-7 text-[#30261d] bg-[#f1eee4] border-white rounded-2xl'>
            <h3 className='text-xl'>Delivery & Pickup</h3>
            <p className='mt-3 text-sm opacity-70'>We offer local delivery and pickup options.
              Contact us for details on delivery areas and timing.</p>
          </div>

        </div>
      </motion.div>

    </section>
  </>
}