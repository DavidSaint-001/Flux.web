import React from 'react';
import Hero from "./Components/Hero";
import Footer from "./Components/Footer";
import Courses from './Components/Courses';
import Testimonials from './Testimonials';

const App = () => {
  return (
    <div className=''>
      <Hero />
      <Courses/>
      <Testimonials/>
      <Footer />
    </div>

  )
}

export default App;
