import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/home/Hero";
import FeaturedProducts from "./components/home/FeaturedProducts";
import ServicesSection from "./components/home/ServicesSection";
import CollectionSection from "./components/home/CollectionSection";
import StorySection from "./components/home/StorySection";
import TestimonialsSection from "./components/home/TestimonialsSection";
import GallerySection from "./components/home/GallerySection";
import NewsletterSection from "./components/home/NewsletterSection";
import Contact from "./components/home/Contact";

function App() {
  return (
    <div className="min-h-screen bg-secondary text-white">
      <Navbar />
      <main className="relative overflow-hidden">
        <Hero />
        <FeaturedProducts/>
        <ServicesSection />
        <CollectionSection />
        <StorySection />
        <TestimonialsSection />
        <GallerySection />
        <NewsletterSection />
        <Contact />
      </main>
      <Footer />
    </div>
     
  );
}

export default App;
