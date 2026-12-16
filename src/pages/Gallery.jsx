import PageHero from '../components/PageHero'
import PageTransition from '../components/PageTransition'
import GalleryGrid from '../components/gallery/GalleryGrid'
import Button from '../components/Button'
import useSeo from '../hooks/useSeo'

export default function Gallery() {
  useSeo({
    title: 'Gallery',
    description:
      'A visual look inside Flow Specialty Coffee — coffee, food, desserts, cafe interiors and the ambience of our G-9/2 space in Islamabad.',
    path: '/gallery',
  })

  return (
    <PageTransition>
      <PageHero
        eyebrow="Inside Flow"
        title="Moments at Flow."
        description="Coffee, plates, corners and quiet details. A look at the room, the bar and the food that fills the day."
        image="/images/cafe-greenhouse.webp"
        imageAlt="Sunlit cafe interior at Flow Specialty Coffee filled with greenery"
        current="Gallery"
      >
        <Button to="/menu" variant="light">
          Explore the Menu
        </Button>
        <Button to="/contact#visit" variant="outlineLight">
          Plan a Visit
        </Button>
      </PageHero>

      <GalleryGrid />
    </PageTransition>
  )
}
