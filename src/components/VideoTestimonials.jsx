import { Play } from 'lucide-react'

function VideoTestimonials() {
  const videos = [
    {
      id: 1,
      title: "Découverte de la vanille malgache",
      embedUrl: "https://www.youtube.com/embed/VIDEO_ID_1",
      customer: "Sophie, cheffe pâtissière"
    },
    {
      id: 2,
      title: "Les épices de Madagascar",
      embedUrl: "https://www.youtube.com/embed/VIDEO_ID_2",
      customer: "Marc, restaurateur"
    }
  ]

  return (
    <section className="py-16 bg-gray-100">
      <div className="container-custom">
        <h2 className="section-title">Ils parlent de nous</h2>
        <p className="section-subtitle">Découvrez les témoignages de nos clients passionnés</p>
        
        <div className="grid md:grid-cols-2 gap-8">
          {videos.map(video => (
            <div key={video.id} className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="relative aspect-video bg-gray-800 flex items-center justify-center">
                {/* Intégration YouTube */}
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-madagascar-green">{video.title}</h3>
                <p className="text-gray-500 text-sm">— {video.customer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}