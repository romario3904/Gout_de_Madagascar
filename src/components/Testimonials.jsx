import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import testimonialsData from '../data/testimonials.json'

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length)
  }

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 bg-madagascar-green">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center">
          Ce que nos clients disent
        </h2>
        <p className="text-white/80 text-center max-w-2xl mx-auto mb-12">
          Des saveurs qui ont conquis les palais les plus exigeants
        </p>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-gray-700 text-lg md:text-xl text-center italic mb-6">
              "{testimonialsData[currentIndex].comment}"
            </p>
            <div className="text-center">
              <p className="font-bold text-madagascar-green text-lg">
                {testimonialsData[currentIndex].name}
              </p>
              <p className="text-gray-500 text-sm">{testimonialsData[currentIndex].location}</p>
            </div>
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -ml-4 md:-ml-6 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
          >
            <ChevronLeft className="w-6 h-6 text-madagascar-green" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-4 md:-mr-6 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
          >
            <ChevronRight className="w-6 h-6 text-madagascar-green" />
          </button>

          <div className="flex justify-center gap-2 mt-6">
            {testimonialsData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'w-8 bg-madagascar-yellow' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
