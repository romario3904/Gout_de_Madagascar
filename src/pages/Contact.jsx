import ContactForm from '../components/ContactForm'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

function Contact() {
  return (
    <div className="pt-24">
      <div className="bg-madagascar-green py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4">
            Contactez-nous
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Une question ? Une commande ? N'hésitez pas à nous contacter
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-madagascar-green mb-6">
              Informations de contact
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-madagascar-yellow flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800">Adresse</h3>
                  <p className="text-gray-600">Lot II M 78 Bis, Antananarivo 101, Madagascar</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-madagascar-yellow flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800">Téléphone</h3>
                  <p className="text-gray-600">+261 32 00 000 00</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-madagascar-yellow flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800">Email</h3>
                  <p className="text-gray-600">contact@legoutdemadagascar.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-madagascar-yellow flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800">Horaires</h3>
                  <p className="text-gray-600">Lundi - Vendredi: 9h - 18h</p>
                  <p className="text-gray-600">Samedi: 9h - 13h</p>
                </div>
              </div>
            </div>

            <div className="mt-8 h-64 bg-gray-200 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4043481.5296354893!2d46.0!3d-18.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x21f3e8a8d1c8f6d3%3A0x0!2sAntananarivo%2C%20Madagascar!5e0!3m2!1sfr!2sfr!4v1234567890123!5m2!1sfr!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </div>
  )
}

export default Contact
