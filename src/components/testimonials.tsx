"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Testimonial {
  id: number
  name: string
  role: string
  image: string
  content: string
  initials: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Edith Usman",
    role: "Ceo at Redline",
    image: "/professional-woman-avatar.png",
    initials: "EU",
    content:
      "One of the windows looking out into the entire product pushes you to its boundaries. Everything is so smooth and seamless.",
  },
  {
    id: 2,
    name: "John Smith",
    role: "Founder at TravelCo",
    image: "/professional-man-avatar.png",
    initials: "JS",
    content: "Amazing experience! The platform made booking our group trip incredibly easy. Highly recommended!",
  },
  {
    id: 3,
    name: "Sarah Williams",
    role: "Manager at Ventures",
    image: "/professional-woman-avatar.png",
    initials: "SW",
    content: "Outstanding service and attention to detail. Our family vacation was perfectly organized.",
  },
]

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1))
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Title */}
          <div>
            <p className="text-sm font-medium text-purple-600 mb-2">TESTIMONIALS</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">What People Say About Us.</h2>
          </div>

          {/* Right Side - Testimonial Card */}
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-lg relative">
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-purple-200">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.716-2.5-8-2.5m9 5c0 1.25-.5 5.5.5 5.5 1 0 1.5-2.5 1.5-5" />
                </svg>
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 text-lg leading-relaxed mb-8">"{currentTestimonial.content}"</p>

              {/* User Info */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
                <div className="w-14 h-14 bg-linear-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {currentTestimonial.initials}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{currentTestimonial.name}</p>
                  <p className="text-sm text-gray-600">{currentTestimonial.role}</p>
                </div>
              </div>

              {/* Navigation Dots */}
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentIndex ? "bg-purple-600 w-8" : "bg-gray-300"
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>

                {/* Arrow Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={goToPrevious}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-5 h-5 text-gray-600" />
                  </button>
                  <button
                    onClick={goToNext}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
