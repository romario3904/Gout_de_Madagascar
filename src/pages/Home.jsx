import Hero from '../components/Hero'
import ProductGrid from '../components/ProductGrid'
import Testimonials from '../components/Testimonials'
import Newsletter from '../components/Newsletter'

function Home({ setCurrentPage }) {
  return (
    <div>
      <Hero setCurrentPage={setCurrentPage} />
      <section id="products">
        <ProductGrid />
      </section>
      <Testimonials />
      <Newsletter />
    </div>
  )
}

export default Home
