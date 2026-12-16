import { motion, useReducedMotion } from 'motion/react'
import SectionHeading from '../SectionHeading'
import SignatureCard from '../SignatureCard'
import Button from '../Button'
import { featuredProductIds, getProductsByIds } from '../../data/menuData'

const EASE = [0.22, 1, 0.36, 1]

export default function SignatureFavorites() {
  const products = getProductsByIds(featuredProductIds)
  const reduceMotion = useReducedMotion()

  return (
    <section className="bg-cream pb-20 md:pb-28 lg:pb-32" aria-labelledby="signatures-heading">
      <div className="container-flow">
        <SectionHeading
          eyebrow="Signature Favourites"
          title="The cups people come back for."
          description="House favourites, poured with care. Tap any drink or dessert to see the full details on our menu."
          action={
            <Button to="/menu" variant="outlineDark" size="sm">
              View Full Menu
            </Button>
          }
          className="pt-4"
          titleClassName="max-w-xl"
          titleId="signatures-heading"
        />

        <motion.div
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: reduceMotion ? {} : { opacity: 0, y: 28 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
              }}
            >
              <SignatureCard product={product} index={index} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
