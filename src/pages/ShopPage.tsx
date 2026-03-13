import { useState, useMemo } from "react"
import { useSearchParams } from "react-router-dom"
import { motion } from "framer-motion"
import { FilterSidebar } from "@/components/shop/FilterSidebar"
import { ProductGrid } from "@/components/shop/ProductGrid"
import { getProducts, type Category, type Gender, type Size } from "@/data/products"
import { SlidersHorizontal, X } from "lucide-react"
import { AnimatePresence } from "framer-motion"

export default function ShopPage() {
  const [searchParams] = useSearchParams()
  const initialGender = (searchParams.get("gender") as Gender) || "all"
  
  const [selectedGender, setSelectedGender] = useState<Gender | "all">(initialGender)
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([])
  const [selectedSizes, setSelectedSizes] = useState<Size[]>([])
  const [maxPrice, setMaxPrice] = useState<number>(500)
  
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const toggleCategory = (category: Category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const toggleSize = (size: Size) => {
    setSelectedSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size)
        : [...prev, size]
    )
  }

  const filteredProducts = useMemo(() => {
    return getProducts().filter(product => {
      // Gender filter
      if (selectedGender !== "all" && product.gender !== selectedGender) return false
      
      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) return false
      
      // Size filter (must have at least one of the selected sizes)
      if (selectedSizes.length > 0 && !selectedSizes.some(size => product.sizes.includes(size))) return false
      
      // Price filter
      if (product.price > maxPrice) return false
      
      return true
    })
  }, [selectedGender, selectedCategories, selectedSizes, maxPrice])

  const title = selectedGender === "women" 
    ? "Women's Collection" 
    : selectedGender === "men" 
      ? "Men's Collection" 
      : "All Collections"

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 pb-20 px-4 md:px-6 container mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif mb-4">{title}</h1>
          <p className="text-muted-foreground">Showing {filteredProducts.length} results</p>
        </div>
        
        {/* Mobile Filter Toggle */}
        <button 
          onClick={() => setMobileFiltersOpen(true)}
          className="md:hidden mt-6 flex items-center space-x-2 border border-border px-4 py-2 uppercase tracking-widest text-sm font-medium w-fit"
        >
          <SlidersHorizontal size={18} />
          <span>Filters</span>
        </button>
      </div>

      <div className="flex relative">
        {/* Desktop Sidebar */}
        <div className="hidden md:block">
          <FilterSidebar 
            selectedGender={selectedGender}
            setSelectedGender={setSelectedGender}
            selectedCategories={selectedCategories}
            toggleCategory={toggleCategory}
            selectedSizes={selectedSizes}
            toggleSize={toggleSize}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
          />
        </div>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {mobileFiltersOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileFiltersOpen(false)}
                className="fixed inset-0 bg-black/50 z-50 md:hidden"
              />
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-background z-50 overflow-y-auto p-6 shadow-xl md:hidden"
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="font-serif text-2xl">Filters</h2>
                  <button onClick={() => setMobileFiltersOpen(false)} className="p-2 -mr-2">
                    <X size={24} />
                  </button>
                </div>
                <FilterSidebar 
                  selectedGender={selectedGender}
                  setSelectedGender={setSelectedGender}
                  selectedCategories={selectedCategories}
                  toggleCategory={toggleCategory}
                  selectedSizes={selectedSizes}
                  toggleSize={toggleSize}
                  maxPrice={maxPrice}
                  setMaxPrice={setMaxPrice}
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <ProductGrid products={filteredProducts} />
      </div>
    </motion.div>
  )
}
