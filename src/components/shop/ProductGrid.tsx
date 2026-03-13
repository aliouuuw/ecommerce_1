import { motion } from "framer-motion"
import { ProductCard } from "@/components/home/BestsellersStrip"
import { type Product } from "@/data/products"

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="flex-1 py-20 text-center">
        <h3 className="font-serif text-2xl mb-4">No products found</h3>
        <p className="text-muted-foreground">Try adjusting your filters to find what you're looking for.</p>
      </div>
    )
  }

  return (
    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="flex justify-center"
        >
          {/* We're reusing the ProductCard but overriding its width classes using a wrapper */}
          <div className="w-full max-w-[320px] [&>div]:w-full">
            <ProductCard product={product} />
          </div>
        </motion.div>
      ))}
    </div>
  )
}
