import { Link } from "react-router-dom"
import { getBestsellers, type Product } from "@/data/products"
import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div 
      className="group relative shrink-0 w-[280px] md:w-[320px] snap-start"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-3/4 bg-muted mb-4 overflow-hidden">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-0' : 'opacity-100'}`}
        />
        {product.images[1] && (
          <img 
            src={product.images[1]} 
            alt={`${product.name} alternate view`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'}`}
          />
        )}
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && <span className="bg-white text-black text-xs uppercase tracking-widest px-2 py-1">New</span>}
          {product.isBestseller && <span className="bg-primary text-white text-xs uppercase tracking-widest px-2 py-1">Bestseller</span>}
        </div>

        {/* Quick Add Overlay */}
        <div className={`absolute bottom-0 left-0 right-0 p-4 transition-transform duration-300 ${isHovered ? 'translate-y-0' : 'translate-y-full'}`}>
          <button 
            className="w-full bg-white/90 backdrop-blur text-black py-3 text-sm uppercase tracking-widest font-medium hover:bg-black hover:text-white transition-colors"
            onClick={(e) => {
              e.preventDefault(); // Prevent navigating to product page
              // Add to cart logic would go here
            }}
          >
            Quick Add
          </button>
        </div>
      </Link>
      
      <div className="text-center">
        <h3 className="font-serif text-lg mb-1"><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
        <p className="text-muted-foreground text-sm">${product.price}</p>
      </div>
    </div>
  )
}

export function BestsellersStrip() {
  const bestsellers = getBestsellers()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  useEffect(() => {
    checkScroll()
    window.addEventListener('resize', checkScroll)
    return () => window.removeEventListener('resize', checkScroll)
  }, [])

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <section className="py-24 px-4 md:px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif mb-2">Iconic Silhouettes</h2>
            <p className="text-muted-foreground">Our most loved styles, curated for you.</p>
          </div>
          <div className="hidden md:flex gap-4">
            <button 
              onClick={() => scroll('left')} 
              disabled={!canScrollLeft}
              className="p-2 border border-border rounded-full disabled:opacity-30 disabled:cursor-not-allowed hover:bg-muted transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => scroll('right')} 
              disabled={!canScrollRight}
              className="p-2 border border-border rounded-full disabled:opacity-30 disabled:cursor-not-allowed hover:bg-muted transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="relative -mx-4 md:mx-0">
          <div 
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory hide-scrollbar px-4 md:px-0 pb-8"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link 
            to="/shop"
            className="inline-block border-b border-primary pb-1 text-sm uppercase tracking-widest font-medium hover:text-primary transition-colors"
          >
            Shop All Bestsellers
          </Link>
        </div>
      </div>
    </section>
  )
}
