import React from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Hero = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
  }

  const texts = [
    "Welcome to Flux",
    "Flux is good",
    "This website is Flux",
  ]

  return (
    <section className="max-w-xl mx-auto p-4 text-center">
      <Slider {...settings}>
        {texts.map((text, index) => (
          <div key={index}>
            <h2 className="text-2xl font-bold text-blue-800">{text}</h2>
          </div>
        ))}
      </Slider>
    </section>
  )
  
}

export default Hero;
