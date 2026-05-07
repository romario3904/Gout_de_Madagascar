import { ArrowRight } from 'lucide-react'

function Hero({ setCurrentPage }) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://th.bing.com/th/id/OIP.LtXT7LLsJWkEbp6aOSx0qgHaE8?w=300&h=200&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 animate-fade-in">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold mb-4">
          Les vraies saveurs <br />de <span className="text-madagascar-yellow">Madagascar</span>
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-white/90">
          Découvrez des produits authentiques, directement de nos plantations à votre cuisine.
          Vanille Bourbon, épices rares et trésors malgaches.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setCurrentPage('products')}
            className="btn-primary flex items-center gap-2 mx-auto sm:mx-0"
          >
            Découvrir nos produits
            <ArrowRight size={20} />
          </button>
          <button 
            onClick={() => setCurrentPage('about')}
            className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-madagascar-green"
          >
            Notre histoire
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
