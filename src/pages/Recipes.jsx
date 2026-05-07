import { useState } from 'react'
import recipesData from '../data/recipes.json'
import RecipeCard from '../components/RecipeCard'

function Recipes() {
  const [category, setCategory] = useState('tous')

  const categories = [
    { id: 'tous', label: 'Toutes' },
    { id: 'plat', label: 'Plats principaux' },
    { id: 'riz', label: 'Riz' },
    { id: 'dessert', label: 'Desserts' },
    { id: 'accompagnement', label: 'Accompagnements' },
  ]

  const filteredRecipes = recipesData.filter(recipe => {
    return category === 'tous' || recipe.category === category
  })

  return (
    <div className="pt-24">
      <div className="bg-gradient-to-r from-madagascar-green to-madagascar-green/80 py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4">
            Recettes Traditionnelles
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Découvrez l'authenticité de la cuisine malgache et ses saveurs uniques
          </p>
        </div>
      </div>

      <div className="py-16 bg-madagascar-cream">
        <div className="container-custom">
          {/* Filtres */}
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

          {/* Grille des recettes */}
          {filteredRecipes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Aucune recette trouvée</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRecipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Section culturelle */}
      <section className="bg-madagascar-green py-12">
        <div className="container-custom text-center text-white">
          <h2 className="text-2xl md:text-3xl font-playfair font-bold mb-3">
            La cuisine malgache
          </h2>
          <p className="text-white/90 max-w-3xl mx-auto">
            La gastronomie malgache est un mélange unique d'influences africaines, asiatiques et européennes. 
            Le riz (vary) est l'aliment de base, accompagné de "laoka" (accompagnements) variés.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Recipes