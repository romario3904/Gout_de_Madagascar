import { useState } from 'react'
import productsData from '../data/products.json'
import ProductCard from './ProductCard'

function ProductGrid() {
  const [category, setCategory] = useState('tous')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    { id: 'tous', label: 'Tous' },
    { id: 'epice', label: 'Épices' },
    { id: 'fruit', label: 'Fruits secs' },
    { id: 'boisson', label: 'Boissons' },
    { id: 'miel', label: 'Miels' },
  ]

  const filteredProducts = productsData.filter(product => {
    const matchCategory = category === 'tous' || product.category === category
    const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        product.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <div className="py-16 bg-madagascar-cream">
      <div className="container-custom">
        <h2 className="section-title">Nos Produits Authentiques</h2>
        <p className="section-subtitle">
          Découvrez notre sélection de produits directement importés de Madagascar
        </p>

        <div className="max-w-md mx-auto mb-8">
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:border-madagascar-green focus:ring-2 focus:ring-madagascar-green/20"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
                category === cat.id
                  ? 'bg-madagascar-green text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-madagascar-yellow hover:text-madagascar-green'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Aucun produit trouvé</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductGrid
