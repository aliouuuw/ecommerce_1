import { useParams, Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { getProductById, type Size } from "@/data/products"
import { ChevronRight, Heart, Minus, Plus } from "lucide-react"
import { clsx } from "clsx"
import { useCart } from "@/lib/cart-context"

export default function ProductPage() {
  const { id } = useParams()
  const product = getProductById(id || "")
  const { addItem } = useCart()
  
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<Size | null>(null)
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-serif mb-4">Product Not Found</h1>
        <p className="text-muted-foreground mb-8">The item you're looking for doesn't exist or has been removed.</p>
        <Link 
          to="/shop"
          className="border-b border-primary pb-1 text-sm uppercase tracking-widest font-medium hover:text-primary transition-colors"
        >
          Return to Shop
        </Link>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 pb-20 px-4 md:px-6 container mx-auto"
    >
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-muted-foreground mb-8">
        <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to={`/shop?gender=${product.gender}`} className="hover:text-foreground transition-colors">
          {product.gender}
        </Link>
        <ChevronRight size={12} />
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Image Gallery */}
        <div className="flex flex-col-reverse md:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible py-2 md:py-0 hide-scrollbar">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={clsx(
                  "w-20 h-24 shrink-0 overflow-hidden border-2 transition-colors",
                  selectedImage === idx ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                )}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main Image */}
          <div className="relative flex-1 aspect-3/4 bg-muted overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedImage}
                src={product.images[selectedImage]}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col pt-4 md:pt-10">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-serif mb-4">{product.name}</h1>
            <p className="text-2xl">${product.price}</p>
          </div>

          <p className="text-muted-foreground mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm uppercase tracking-wider font-medium">Select Size</span>
              <button className="text-xs uppercase tracking-wider underline text-muted-foreground hover:text-foreground transition-colors">
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={clsx(
                    "py-3 text-sm border transition-colors flex items-center justify-center",
                    selectedSize === size
                      ? "border-primary bg-primary text-white"
                      : "border-border text-foreground hover:border-primary"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && (
              <p className="text-red-500 text-xs mt-2 opacity-0 data-[error=true]:opacity-100 transition-opacity" id="size-error">
                Please select a size
              </p>
            )}
          </div>

          <div className="mb-8">
            <span className="text-sm uppercase tracking-wider font-medium block mb-4">Quantity</span>
            <div className="flex items-center border border-border w-fit">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              >
                <Minus size={16} />
              </button>
              <span className="w-12 text-center text-sm">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button 
              className="flex-1 bg-black text-white py-4 text-sm uppercase tracking-widest font-medium hover:bg-primary transition-colors relative overflow-hidden group"
              onClick={() => {
                if (!selectedSize) {
                  document.getElementById('size-error')?.setAttribute('data-error', 'true')
                  setTimeout(() => {
                    document.getElementById('size-error')?.setAttribute('data-error', 'false')
                  }, 3000)
                  return
                }
                addItem(product, selectedSize, quantity)
              }}
            >
              <span className="relative z-10">Add to Bag</span>
              <div className="absolute inset-0 bg-primary transform scale-y-0 origin-bottom transition-transform duration-300 group-hover:scale-y-100" />
            </button>
            <button className="p-4 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors group">
              <Heart size={20} className="transition-transform group-hover:scale-110 group-active:scale-95" />
            </button>
          </div>

          {/* Accordion Details */}
          <div className="border-t border-border">
            {['Details & Care', 'Shipping & Returns'].map((title) => (
              <details key={title} className="group border-b border-border">
                <summary className="flex items-center justify-between py-5 cursor-pointer list-none text-sm uppercase tracking-wider font-medium">
                  {title}
                  <span className="transition group-open:rotate-45">
                    <Plus size={16} />
                  </span>
                </summary>
                <div className="pb-5 text-sm text-muted-foreground leading-relaxed animate-in fade-in duration-300">
                  {title === 'Details & Care' ? (
                    <ul className="list-disc pl-4 space-y-2">
                      <li>Dry clean only</li>
                      <li>Handle with care to preserve embroidery</li>
                      <li>Store in provided garment bag</li>
                      <li>Designed in Paris, crafted by artisans in Marrakech</li>
                    </ul>
                  ) : (
                    <p>
                      Complimentary worldwide shipping on orders over $300. 
                      Returns are accepted within 14 days of delivery. 
                      Items must be unworn with original tags attached.
                    </p>
                  )}
                </div>
              </details>
            ))}
          </div>

        </div>
      </div>
    </motion.div>
  )
}
