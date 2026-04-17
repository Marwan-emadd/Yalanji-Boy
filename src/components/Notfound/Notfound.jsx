import React from 'react'
import Styles from './Notfound.module.css'
import { Link } from 'react-router-dom'

export default function Notfound() {
  return <>
    <div className='flex flex-col justify-center items-center'>
       <h2 className='mt-20 text-center text-7xl font-large'>404</h2>
       <p className='my-8 text-center text-lg opacity-75'>The page you're looking for doesn't exist.</p>
       <button className="mb-10 w-35 h-12 bg-[#5e783a] text-white text-sm font-small rounded-3xl hover:opacity-80 cursor-pointer transition-all duration-300"><Link to="/"> Back to Home</Link></button>

    </div>
   
  </>
}
