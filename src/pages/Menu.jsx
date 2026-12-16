import PageHero from '../components/PageHero'
import PageTransition from '../components/PageTransition'
import MenuExplorer from '../components/menu/MenuExplorer'
import Button from '../components/Button'
import useSeo from '../hooks/useSeo'
import { FaWhatsapp } from 'react-icons/fa6'
import { whatsappMessages, whatsappLink } from '../data/businessInfo'

export default function Menu() {
  useSeo({
    title: 'Our Menu',
    description:
      'Explore the full Flow Specialty Coffee menu — hot and iced coffee, slow bar brews, matcha, chocolate, tea, sandwiches, salads, breakfast and desserts with prices in PKR.',
    path: '/menu',
  })

  return (
    <PageTransition>
      <PageHero
        eyebrow="Our Menu"
        title="Coffee, food & something sweet."
        description="From espresso and slow-bar brews to breakfast, sandwiches and desserts — browse the full menu, filter by category and find your next order."
        image="/images/beans-texture.webp"
        imageAlt="Freshly roasted coffee beans"
        current="Our Menu"
      >
        <Button
          href={whatsappLink(whatsappMessages.menu)}
          target="_blank"
          rel="noopener noreferrer"
          variant="caramel"
        >
          <FaWhatsapp className="h-4 w-4" />
          Menu Enquiry
        </Button>
        <Button to="/contact#visit" variant="outlineLight">
          Plan a Visit
        </Button>
      </PageHero>

      <MenuExplorer />
    </PageTransition>
  )
}
