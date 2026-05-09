import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/sections/HeroSection'
import GallerySection from '../components/sections/GallerySection'
import galleryItems from '../data/galleryItems'

function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <section id="about" className="mx-auto max-w-6xl px-6 py-14">
          <h3 className="text-3xl font-bold text-slate-900">About Us</h3>
          <p className="mt-4 max-w-3xl text-slate-600">
            Apna Guest House offers a peaceful stay with modern amenities, warm hospitality,
            and budget-friendly comfort for solo travelers, families, and business guests.
          </p>
        </section>
        <GallerySection items={galleryItems} />
      </main>
      <Footer />
    </div>
  )
}

export default HomePage
