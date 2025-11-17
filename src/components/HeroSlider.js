'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1920&h=1080&fit=crop',
      title: 'Empowering Through Education',
      description: 'Building a brighter future for underprivileged children across India'
    },
    {
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1920&h=1080&fit=crop',
      title: 'Knowledge is Power',
      description: 'Providing quality education to every child, regardless of their background'
    },
    {
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1920&h=1080&fit=crop',
      title: 'Community Development',
      description: 'Transforming lives through education and skill development programs'
    },
    {
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1920&h=1080&fit=crop',
      title: 'Together We Grow',
      description: 'Join us in making education accessible for all children'
    },
    {
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&h=1080&fit=crop',
      title: 'Creating Opportunities',
      description: 'Every child deserves a chance to learn and succeed in life'
    },
    {
      image: 'https://images.unsplash.com/photo-1544928147-79a2dbc1f389?w=1920&h=1080&fit=crop',
      title: 'Hope for Tomorrow',
      description: 'Inspiring change through education and dedication to children'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="relative w-full h-[80vh] overflow-hidden rounded-xl shadow-lg">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-start px-10 sm:px-20 text-white">
            <h1 className="text-4xl sm:text-6xl font-bold mb-4">{slide.title}</h1>
            <p className="text-lg sm:text-2xl mb-6">{slide.description}</p>

            <div className="flex gap-4">
              <button className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-lg rounded-lg shadow-lg">
                Donate Now
              </button>

              <button className="px-6 py-3 bg-white/20 hover:bg-white/40 text-white text-lg rounded-lg backdrop-blur-md border border-white/50">
                Learn More
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Slider Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/30 hover:bg-white/50 rounded-full"
      >
        <ChevronLeft className="text-white" size={28} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/30 hover:bg-white/50 rounded-full"
      >
        <ChevronRight className="text-white" size={28} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 w-full flex justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-white w-12'
                : 'bg-white/50 w-3 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
