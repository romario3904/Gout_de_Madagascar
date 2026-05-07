import ProductGrid from '../components/ProductGrid'

function Products() {
  return (
    <div className="pt-24">
      <div className="bg-madagascar-green py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4">
            Nos Produits
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Découvrez notre gamme complète de produits authentiques de Madagascar
          </p>
        </div>
      </div>
      <ProductGrid />
    </div>
  )
}

export default Products
