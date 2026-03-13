import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Check } from "lucide-react"
import { useState } from "react"
import { type Category, type Gender, type Size } from "@/data/products"
import { clsx } from "clsx"

interface FilterSidebarProps {
  selectedGender: Gender | 'all';
  setSelectedGender: (gender: Gender | 'all') => void;
  selectedCategories: Category[];
  toggleCategory: (category: Category) => void;
  selectedSizes: Size[];
  toggleSize: (size: Size) => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
}

export function FilterSidebar({
  selectedGender,
  setSelectedGender,
  selectedCategories,
  toggleCategory,
  selectedSizes,
  toggleSize,
  maxPrice,
  setMaxPrice
}: FilterSidebarProps) {
  const [openSections, setOpenSections] = useState({
    gender: true,
    category: true,
    size: true,
    price: true
  })

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const FilterSection = ({ 
    title, 
    sectionKey, 
    children 
  }: { 
    title: string, 
    sectionKey: keyof typeof openSections, 
    children: React.ReactNode 
  }) => (
    <div className="border-b border-border py-6">
      <button 
        className="flex w-full items-center justify-between uppercase tracking-wider text-sm font-medium"
        onClick={() => toggleSection(sectionKey)}
      >
        {title}
        <motion.div
          animate={{ rotate: openSections[sectionKey] ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </button>
      
      <AnimatePresence>
        {openSections[sectionKey] && (
          <motion.div
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: "auto", opacity: 1, marginTop: 24 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )

  const genders: { value: Gender | 'all', label: string }[] = [
    { value: 'all', label: 'All Collections' },
    { value: 'women', label: "Women's" },
    { value: 'men', label: "Men's" }
  ]

  const categories: { value: Category, label: string }[] = [
    { value: 'abaya', label: 'Abayas' },
    { value: 'jelaba', label: 'Jelabas' },
    { value: 'accessories', label: 'Accessories' }
  ]

  const sizes: Size[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  return (
    <div className="w-full md:w-64 shrink-0 pr-0 md:pr-8">
      <div className="sticky top-28">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl">Filters</h2>
          <button 
            onClick={() => {
              setSelectedGender('all')
              // Note: in a real app you'd want a clear all method passed down
            }}
            className="text-sm text-muted-foreground underline underline-offset-4"
          >
            Clear All
          </button>
        </div>

        <FilterSection title="Collection" sectionKey="gender">
          <div className="space-y-3">
            {genders.map(({ value, label }) => (
              <label key={value} className="flex items-center space-x-3 cursor-pointer group">
                <div className={clsx(
                  "w-4 h-4 rounded-full border flex items-center justify-center transition-colors",
                  selectedGender === value ? "border-primary" : "border-border group-hover:border-primary/50"
                )}>
                  {selectedGender === value && <div className="w-2 h-2 rounded-full bg-primary" />}
                </div>
                <input 
                  type="radio" 
                  name="gender" 
                  value={value} 
                  checked={selectedGender === value}
                  onChange={() => setSelectedGender(value)}
                  className="hidden"
                />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {label}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Category" sectionKey="category">
          <div className="space-y-3">
            {categories.map(({ value, label }) => (
              <label key={value} className="flex items-center space-x-3 cursor-pointer group">
                <div className={clsx(
                  "w-4 h-4 border flex items-center justify-center transition-colors",
                  selectedCategories.includes(value) ? "bg-primary border-primary text-white" : "border-border group-hover:border-primary/50"
                )}>
                  {selectedCategories.includes(value) && <Check size={12} strokeWidth={3} />}
                </div>
                <input 
                  type="checkbox" 
                  checked={selectedCategories.includes(value)}
                  onChange={() => toggleCategory(value)}
                  className="hidden"
                />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {label}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Size" sectionKey="size">
          <div className="grid grid-cols-3 gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className={clsx(
                  "py-2 text-sm border transition-colors",
                  selectedSizes.includes(size) 
                    ? "border-primary bg-primary text-white" 
                    : "border-border text-muted-foreground hover:border-primary"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Price Range" sectionKey="price">
          <div className="px-1">
            <input 
              type="range" 
              min="0" 
              max="500" 
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between mt-4 text-sm text-muted-foreground">
              <span>$0</span>
              <span>Up to ${maxPrice}</span>
            </div>
          </div>
        </FilterSection>
      </div>
    </div>
  )
}
