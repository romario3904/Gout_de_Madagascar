// src/components/RegionMap.jsx
function RegionMap() {
  const regions = [
    { name: "Sava", product: "Vanille", color: "bg-green-500" },
    { name: "Masoala", product: "Poivre sauvage", color: "bg-yellow-500" },
    { name: "Analanjirofo", product: "Girofle", color: "bg-orange-500" },
    { name: "Nosy Be", product: "Rhum, Ylang-ylang", color: "bg-blue-500" },
    { name: "Andasibe", product: "Miel de forêt", color: "bg-amber-600" }
  ]

  return (
    <div className="py-16">
      <div className="container-custom">
        <h2 className="section-title">Nos régions productrices</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {regions.map((region, idx) => (
            <div key={idx} className="bg-white rounded-lg p-4 shadow hover:shadow-md transition">
              <div className={`w-3 h-3 ${region.color} rounded-full inline-block mr-2`}></div>
              <h3 className="font-bold text-madagascar-green inline">{region.name}</h3>
              <p className="text-gray-600 text-sm mt-1">Produits : {region.product}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}