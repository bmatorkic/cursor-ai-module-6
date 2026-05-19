import { ProductCard } from '../exercises/exercise1/ProductCard'

const sample = {
  id: 'sku-aurora-01',
  title: 'Aurora Wireless Headphones',
  description:
    'Comfort-fit memory foam, 32-hour battery, and adaptive noise cancellation for travel and focused work sessions.',
  price: 199.99,
  imageUrl:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
  imageAlt: 'Black over-ear headphones on a yellow background',
  rating: 4.2,
}

export default function Exercise1Page() {
  return (
    <main className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col items-center justify-center gap-10 bg-slate-50 px-4 py-12 sm:px-6 lg:px-8 dark:bg-slate-950">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">Featured product</h1>
      <div className="grid w-full max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2">
        <ProductCard
          {...sample}
          onAddToCart={(id) => {
            console.log('Added to cart:', id)
          }}
        />
        <ProductCard
          id="sku-lumen-02"
          title="Lumen Desk Lamp"
          description="Warm-to-cool tunable LED with touch dimmer and USB-C charging port for your workspace."
          price={84.5}
          currency="USD"
          imageUrl="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80"
          imageAlt="Minimal desk lamp on a wooden table"
          rating={5}
          onAddToCart={(id) => {
            console.log('Added to cart:', id)
          }}
        />
      </div>
    </main>
  )
}
