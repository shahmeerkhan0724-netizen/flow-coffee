import PageTransition from '../components/PageTransition'
import Hero from '../components/home/Hero'
import BrandMarquee from '../components/home/BrandMarquee'
import BrandIntro from '../components/home/BrandIntro'
import SignatureFavorites from '../components/home/SignatureFavorites'
import CoffeeExperience from '../components/home/CoffeeExperience'
import FoodDesserts from '../components/home/FoodDesserts'
import WhyFlow from '../components/home/WhyFlow'
import Reviews from '../components/home/Reviews'
import LocationSection from '../components/home/LocationSection'
import FinalCTA from '../components/home/FinalCTA'
import useSeo from '../hooks/useSeo'

export default function Home() {
  useSeo({
    title: 'Specialty Coffee in Islamabad',
    description:
      'Flow Specialty Coffee in G-9/2, New Blue Area, Islamabad. Handcrafted specialty coffee, breakfast, sandwiches, salads and desserts in a warm, design-led space.',
    path: '/',
  })

  return (
    <PageTransition>
      <Hero />
      <BrandMarquee />
      <BrandIntro />
      <SignatureFavorites />
      <CoffeeExperience />
      <FoodDesserts />
      <WhyFlow />
      <Reviews />
      <LocationSection />
      <FinalCTA />
    </PageTransition>
  )
}
