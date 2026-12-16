import PageTransition from '../components/PageTransition'
import Button from '../components/Button'
import useSeo from '../hooks/useSeo'

export default function NotFound() {
  useSeo({
    title: 'Page Not Found',
    description: 'The page you were looking for could not be found.',
    path: '/404',
  })

  return (
    <PageTransition>
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-espresso py-32 text-cream grain">
        <img
          src="/images/coffee-cup-dark.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/80 to-espresso/50"
          aria-hidden="true"
        />
        <div className="container-flow relative flex flex-col items-center text-center">
          <span className="text-[0.6rem] uppercase tracking-[0.3em] text-caramel">404</span>
          <h1 className="mt-6 max-w-2xl text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.98] tracking-[-0.025em]">
            This cup is empty.
          </h1>
          <p className="mt-5 max-w-md text-[0.92rem] leading-[1.8] text-cream/60">
            The page you were looking for has moved or no longer exists. Let us point you back
            towards the coffee.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button to="/" variant="light">
              Back Home
            </Button>
            <Button to="/menu" variant="outlineLight">
              Explore the Menu
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
