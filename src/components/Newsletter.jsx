import { useState } from 'react'
import { Send } from 'lucide-react'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <section className="py-16 bg-gradient-to-r from-madagascar-green to-madagascar-green/80">
      <div className="container-custom text-center">
        <h2 className="text-3xl font-bold text-white mb-3">Newsletter</h2>
        <p className="text-white/90 mb-8 max-w-md mx-auto">
          Recevez nos recettes malgaches et offres exclusives chaque mois
        </p>
        
        {subscribed ? (
          <div className="bg-white text-madagascar-green px-6 py-4 rounded-lg inline-block">
            ✅ Merci pour votre inscription !
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-madagascar-yellow"
            />
            <button
              type="submit"
              className="bg-madagascar-yellow text-madagascar-green px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition flex items-center justify-center gap-2"
            >
              S'inscrire
              <Send size={18} />
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Newsletter
