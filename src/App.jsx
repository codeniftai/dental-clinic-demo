import { useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Doctor from './components/Doctor'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'
import Booking from './components/Booking'
import Locations from './components/Locations'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Doctor />
        <WhyChooseUs />
        <Testimonials />
        <Gallery />
        <Booking />
        <Locations />
        <FAQ />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  )
}

export default App
