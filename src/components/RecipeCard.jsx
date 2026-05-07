import { useState } from 'react'
import { Clock, MapPin, ChefHat, X, BookOpen } from 'lucide-react'

function RecipeCard({ recipe }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
        <div className="relative overflow-hidden h-56">
          <img 
            src={recipe.image} 
            alt={recipe.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {recipe.badge && (
            <span className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              {recipe.badge}
            </span>
          )}
          <span className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
            <MapPin size={12} />
            {recipe.region}
          </span>
        </div>
        <div className="p-5">
          <h3 className="text-xl font-playfair font-bold text-madagascar-green mb-2">
            {recipe.name}
          </h3>
          <p className="text-gray-600 text-sm mb-3">{recipe.description}</p>
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {recipe.prepTime}
            </span>
            <span className="flex items-center gap-1">
              <ChefHat size={14} />
              {recipe.difficulty}
            </span>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="w-full bg-madagascar-green text-white px-4 py-2 rounded-lg font-semibold hover:bg-madagascar-green/80 transition flex items-center justify-center gap-2"
          >
            <BookOpen size={16} />
            Voir la recette
          </button>
        </div>
      </div>

      {/* Modal de recette */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 z-10"
              >
                <X size={24} />
              </button>
              <img src={recipe.image} alt={recipe.name} className="w-full h-64 object-cover rounded-t-xl" />
              <div className="p-6">
                <h2 className="text-3xl font-playfair font-bold text-madagascar-green mb-2">{recipe.name}</h2>
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
                  <span className="flex items-center gap-1"><MapPin size={16} /> {recipe.region}</span>
                  <span className="flex items-center gap-1"><Clock size={16} /> Préparation : {recipe.prepTime}</span>
                  <span className="flex items-center gap-1">🍳 Cuisson : {recipe.cookTime}</span>
                  <span className="flex items-center gap-1"><ChefHat size={16} /> {recipe.difficulty}</span>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-madagascar-green mb-3">Ingrédients</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {recipe.ingredients.map((ing, idx) => (
                        <li key={idx}>{ing}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-madagascar-green mb-3">Préparation</h3>
                    <ol className="list-decimal list-inside space-y-2 text-gray-700">
                      {recipe.instructions.map((inst, idx) => (
                        <li key={idx}>{inst}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200">
                  <p className="text-center text-gray-500 text-sm italic">
                    🇲🇬 Recette traditionnelle malgache - Mazotoa homana ! (Bon appétit !)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default RecipeCard