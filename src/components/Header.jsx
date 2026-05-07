import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

function Header({ currentPage, setCurrentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home', label: 'Accueil' },
    { id: 'products', label: 'Nos Produits' },
     { id: 'recipes', label: 'Recettes' },
     { id: 'about', label: 'Notre histoire' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-madagascar-green shadow-lg py-3' : 'bg-madagascar-green/95 py-5'
    }`}>
      <div className="container-custom">
        <div className="flex justify-between items-center">
          <div 
            onClick={() => setCurrentPage('home')}
            className="cursor-pointer"
          >
            <h1 className="text-2xl md:text-3xl font-playfair font-bold text-white">
              Le goût de <span className="text-madagascar-yellow">Madagascar</span>
            </h1>
            <p className="text-white/80 text-xs italic">Tsara tsiro</p>
          </div>

          <nav className="hidden md:flex space-x-8">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id)
                  setIsMenuOpen(false)
                }}
                className={`text-white font-medium transition-colors hover:text-madagascar-yellow relative ${
                  currentPage === item.id ? 'text-madagascar-yellow' : ''
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-madagascar-yellow"></span>
                )}
              </button>
            ))}
          </nav>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id)
                  setIsMenuOpen(false)
                }}
                className={`block w-full text-left text-white font-medium py-2 transition-colors hover:text-madagascar-yellow ${
                  currentPage === item.id ? 'text-madagascar-yellow' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
