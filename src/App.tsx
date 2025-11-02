import Hero from "./components/hero"
import Services from "./components/services"
import Destinations from "./components/destinations"
import BookingSteps from "./components/booking-steps"
import Testimonials from "./components/testimonials"
import Newsletter from "./components/newsletter"
import Footer from "./components/footer"

export default function App() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <Services />
      <Destinations />
      <BookingSteps />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  )
}
