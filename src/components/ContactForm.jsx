import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    setIsLoading(false)
    
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      {isSubmitted ? (
        <div className="text-center py-12">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-madagascar-green mb-2">Message envoyé !</h3>
          <p className="text-gray-600">Nous vous répondrons dans les plus brefs délais.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Nom complet *</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-madagascar-green focus:ring-2 focus:ring-madagascar-green/20"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email *</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-madagascar-green focus:ring-2 focus:ring-madagascar-green/20"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Sujet *</label>
            <select
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-madagascar-green"
            >
              <option value="">Sélectionnez un sujet</option>
              <option value="commande">Commande</option>
              <option value="information">Demande d'information</option>
              <option value="partenariat">Partenariat</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Message *</label>
            <textarea
              name="message"
              required
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-madagascar-green focus:ring-2 focus:ring-madagascar-green/20"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              'Envoi en cours...'
            ) : (
              <>
                Envoyer le message
                <Send size={18} />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  )
}

export default ContactForm
