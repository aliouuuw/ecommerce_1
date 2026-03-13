import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { Layout } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import HomePage from "@/pages/HomePage"
import ShopPage from "@/pages/ShopPage"
import ProductPage from "@/pages/ProductPage"
import AboutPage from "@/pages/AboutPage"
import ContactPage from "@/pages/ContactPage"
import { CartSheet } from "@/components/shop/CartSheet"
import { CartProvider } from "@/lib/cart-context"
import { AnimatePresence } from "framer-motion"

function AppRoutes() {
  const location = useLocation()
  
  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="shop" element={<ShopPage />} />
            <Route path="product/:id" element={<ProductPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </AnimatePresence>
      <CartSheet />
      <Footer />
    </>
  )
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
