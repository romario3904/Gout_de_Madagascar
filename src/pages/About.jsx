import { Leaf, Users, Award, Heart, MapPin, Clock, Phone, Mail } from 'lucide-react'

function About() {
  const values = [
    { icon: Leaf, title: "Authenticité", desc: "Des produits 100% naturels, sans additifs ni conservateurs" },
    { icon: Users, title: "Commerce équitable", desc: "Partenariat direct avec 45 coopératives locales" },
    { icon: Award, title: "Qualité supérieure", desc: "Sélection rigoureuse des meilleurs produits" },
    { icon: Heart, title: "Passion partagée", desc: "Amour de la gastronomie et de la culture malgache" }
  ]

  const stats = [
    { number: "45+", label: "Producteurs partenaires" },
    { number: "6", label: "Régions couvertes" },
    { number: "15+", label: "Produits authentiques" },
    { number: "100%", label: "Satisfaction client" }
  ]

  return (
    <div className="pt-24">
      {/* Hero section */}
      <div className="bg-madagascar-green py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4">
            Notre Histoire
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Une aventure humaine au cœur des saveurs de Madagascar
          </p>
        </div>
      </div>

      {/* Histoire principale */}
      <div className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-playfair font-bold text-madagascar-green mb-4">
                Depuis 2015
              </h2>
              <p className="text-gray-600 mb-4">
                L'aventure <span className="font-semibold text-madagascar-green">"Le goût de Madagascar"</span> a commencé lors d'un voyage 
                de son fondateur, passionné par les saveurs uniques de la Grande Île.
              </p>
              <p className="text-gray-600 mb-4">
                Séduit par l'authenticité et la qualité exceptionnelle des épices malgaches, 
                il décide de créer un pont direct entre les producteurs locaux et les amateurs 
                de gastronomie du monde entier.
              </p>
              <p className="text-gray-600 mb-4">
                Aujourd'hui, nous collaborons avec plus de <span className="font-semibold text-madagascar-green">45 coopératives locales</span>, 
                soutenant ainsi l'économie locale et l'agriculture durable.
              </p>
              <p className="text-gray-600">
                Notre mission : faire découvrir au monde entier l'authenticité des produits malgaches, 
                de la vanille Bourbon au poivre sauvage, en passant par le girofle et le miel de forêt.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden shadow-xl">
              <img 
                src="https://th.bing.com/th/id/OIP.uElKm41WwLrxqNQmUDuhzwHaEK?w=317&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
                alt="Paysage Madagascar"
                className="w-full h-96 object-cover"
              />
            </div>
          </div>

          {/* Nos valeurs */}
          <h2 className="text-3xl font-playfair font-bold text-madagascar-green text-center mb-12">
            Nos Valeurs
          </h2>
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {values.map((item, idx) => (
              <div key={idx} className="p-6 bg-white rounded-xl shadow-lg text-center hover:shadow-xl transition">
                <item.icon className="w-12 h-12 text-madagascar-yellow mx-auto mb-4" />
                <h3 className="text-xl font-bold text-madagascar-green mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Statistiques */}
          <div className="bg-madagascar-green rounded-2xl py-12 px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="text-3xl md:text-4xl font-bold text-madagascar-yellow">{stat.number}</div>
                  <p className="text-white/80 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Engagements */}
      <div className="bg-gray-50 py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-playfair font-bold text-madagascar-green text-center mb-12">
            Nos Engagements
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-3">🌱</div>
              <h3 className="text-xl font-bold text-madagascar-green mb-2">Agriculture durable</h3>
              <p className="text-gray-500">Nous privilégions les méthodes de culture respectueuses de l'environnement.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-3">🤝</div>
              <h3 className="text-xl font-bold text-madagascar-green mb-2">Prix équitable</h3>
              <p className="text-gray-500">Les producteurs reçoivent une juste rémunération pour leur travail.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-3">📦</div>
              <h3 className="text-xl font-bold text-madagascar-green mb-2">Traçabilité totale</h3>
              <p className="text-gray-500">Chaque produit a une origine claire et vérifiable.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About