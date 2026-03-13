import { Link, Outlet, useLocation } from "react-router-dom"
import { ShoppingBag, Menu, X, Search, User } from "lucide-react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { clsx } from "clsx"
import { useCart } from "@/lib/cart-context"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const { itemCount, setIsOpen: setCartOpen } = useCart()
  
  const isHome = location.pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Shop All", path: "/shop" },
    { name: "Women", path: "/shop?gender=women" },
    { name: "Men", path: "/shop?gender=men" },
    { name: "Our Story", path: "/about" },
  ]

  const isTransparent = isHome && !isScrolled && !mobileMenuOpen

  return (
    <header 
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b",
        isTransparent 
          ? "bg-transparent text-white border-transparent" 
          : "bg-background text-foreground border-border shadow-sm"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 -ml-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={clsx(
                "text-sm tracking-wide uppercase font-medium relative group overflow-hidden"
              )}
            >
              {link.name}
              <span className={clsx(
                "absolute bottom-0 left-0 w-full h-px transform origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100",
                isTransparent ? "bg-white" : "bg-primary"
              )} />
            </Link>
          ))}
        </nav>

        {/* Logo */}
        <Link to="/" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-wider m-0 p-0 leading-none uppercase">Maison Aura</h1>
        </Link>

        {/* Right Icons */}
        <div className="flex items-center space-x-4 md:space-x-6">
          <button className="hidden md:block p-1 hover:text-primary transition-colors">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button className="hidden md:block p-1 hover:text-primary transition-colors">
            <User size={20} strokeWidth={1.5} />
          </button>
          <button 
            className="p-1 hover:text-primary transition-colors relative"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span 
                  key={itemCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className={clsx(
                    "absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold",
                    isTransparent ? "bg-white text-black" : "bg-primary text-white"
                  )}
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "100vh", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-background text-foreground absolute top-20 left-0 w-full"
          >
            <div className="flex flex-col px-6 pt-8 pb-12 space-y-6 h-full">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-serif tracking-wider uppercase border-b border-border pb-4"
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="mt-auto pt-10 flex space-x-6 border-t border-border">
                <button className="flex items-center space-x-2 text-sm uppercase tracking-wider">
                  <User size={18} />
                  <span>Account</span>
                </button>
                <button className="flex items-center space-x-2 text-sm uppercase tracking-wider">
                  <Search size={18} />
                  <span>Search</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="grow flex flex-col">
        <Outlet />
      </main>
      {/* Footer component would go here */}
    </div>
  )
}
