import { useState } from 'react'
import { Eye, ShoppingBag, X } from 'lucide-react'

function ProductCard({ product }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
        <div className="relative overflow-hidden h-64">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {product.badge && (
            <span className="absolute top-4 right-4 bg-madagascar-yellow text-madagascar-green px-3 py-1 rounded-full text-sm font-semibold">
              {product.badge}
            </span>
          )}
        </div>
        <div className="p-5">
          <h3 className="text-xl font-playfair font-bold text-madagascar-green mb-2">
            {product.name}
          </h3>
          <p className="text-gray-600 text-sm mb-2">{product.origin}</p>
          <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-madagascar-green">{product.price}</span>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowModal(true)}
                className="bg-madagascar-green text-white p-2 rounded-full hover:bg-madagascar-green/80 transition"
              >
                <Eye size={18} />
              </button>
              <button className="bg-madagascar-yellow text-madagascar-green p-2 rounded-full hover:bg-madagascar-yellow/80 transition">
                <ShoppingBag size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
              >
                <X size={24} />
              </button>
              <img src={product.image} alt={product.name} className="w-full h-80 object-cover rounded-t-xl" />
              <div className="p-6">
                <h2 className="text-2xl font-playfair font-bold text-madagascar-green mb-2">{product.name}</h2>
                <p className="text-madagascar-yellow font-semibold mb-4">{product.origin}</p>
                <p className="text-gray-700 mb-4">{product.description}</p>
                <p className="text-gray-600 mb-4"><strong>Saveur :</strong> {product.flavor}</p>
                <p className="text-gray-600 mb-6"><strong>Utilisation :</strong> {product.usage}</p>
                <div className="flex justify-between items-center">
                  <span className="text-3xl font-bold text-madagascar-green">{product.price}</span>
                  <button className="btn-primary">Commander</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ProductCard
