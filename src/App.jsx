import React from 'react'
import Navbar from './components/Navbar'
import HeroSlides from './components/HeroSlides'

import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <a href="https://github.com/LaibaFirdouse" target='_blank' className='fixed font-semibold z-[1000] px-5 py-1 rounded-full left-1/2 -translate-x-1/2 bottom-2 cursor-pointer bg-black text-white shadow-sm shadow-white'>Crafted with 💖 by <span className='font-bold'>Laiba Firdouse</span></a>
      <Navbar />
      <HeroSlides />

      <Footer />
    </>
  )
}

export default App
