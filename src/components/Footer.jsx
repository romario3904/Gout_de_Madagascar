import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react'

function Footer({ setCurrentPage }) {
  return (
    <footer className="bg-madagascar-green text-white pt-12 pb-6">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-playfair font-bold mb-4">Le goût de Madagascar</h3>
            <p className="text-white/80 text-sm">
              Des produits authentiques directement des petits producteurs malgaches à votre table.
              Vanille, épices et saveurs uniques.
            </p>
            <p className="text-white/70 text-xs mt-2 italic">Miarahaba anao — Bienvenue</p>
          </div>

          <div>
            <h3 className="text-xl font-playfair font-bold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li><button onClick={() => setCurrentPage('home')} className="text-white/80 hover:text-madagascar-yellow transition">Accueil</button></li>
              <li><button onClick={() => setCurrentPage('products')} className="text-white/80 hover:text-madagascar-yellow transition">Nos produits</button></li>
              <li><button onClick={() => setCurrentPage('recipes')} className="text-white/80 hover:text-madagascar-yellow transition">Recettes malgaches</button></li>
              <li><button onClick={() => setCurrentPage('about')} className="text-white/80 hover:text-madagascar-yellow transition">Notre histoire</button></li>
              <li><button onClick={() => setCurrentPage('contact')} className="text-white/80 hover:text-madagascar-yellow transition">Contact</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-playfair font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-white/80 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:contact@legoutdemadagascar.com" className="hover:text-madagascar-yellow">
                  contact@legoutdemadagascar.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+261320000000" className="hover:text-madagascar-yellow">
                  +261 32 00 00 000
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Antananarivo, Madagascar</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-white/80 hover:text-madagascar-yellow transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-white/80 hover:text-madagascar-yellow transition">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center text-white/60 text-sm">
          <p>&copy; 2025 Le goût de Madagascar. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer