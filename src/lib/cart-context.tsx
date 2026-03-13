import React, { createContext, useContext, useState, useEffect } from 'react'
import type { Product, Size } from '@/data/products'

export interface CartItem {
  product: Product;
  size: Size;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, size: Size, quantity: number) => void;
  removeItem: (productId: string, size: Size) => void;
  updateQuantity: (productId: string, size: Size, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  // Load from local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('maison_aura_cart')
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart))
      } catch (e) {
        console.error('Failed to parse cart data', e)
      }
    }
  }, [])

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('maison_aura_cart', JSON.stringify(items))
  }, [items])

  const addItem = (product: Product, size: Size, quantity: number) => {
    setItems(currentItems => {
      const existingItemIndex = currentItems.findIndex(
        item => item.product.id === product.id && item.size === size
      )

      if (existingItemIndex > -1) {
        const newItems = [...currentItems]
        newItems[existingItemIndex].quantity += quantity
        return newItems
      }

      return [...currentItems, { product, size, quantity }]
    })
    setIsOpen(true) // Open cart when adding item
  }

  const removeItem = (productId: string, size: Size) => {
    setItems(currentItems => 
      currentItems.filter(item => !(item.product.id === productId && item.size === size))
    )
  }

  const updateQuantity = (productId: string, size: Size, quantity: number) => {
    if (quantity < 1) {
      removeItem(productId, size)
      return
    }

    setItems(currentItems => {
      const existingItemIndex = currentItems.findIndex(
        item => item.product.id === productId && item.size === size
      )

      if (existingItemIndex > -1) {
        const newItems = [...currentItems]
        newItems[existingItemIndex].quantity = quantity
        return newItems
      }

      return currentItems
    })
  }

  const clearCart = () => {
    setItems([])
  }

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce((total, item) => total + (item.product.price * item.quantity), 0)

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      itemCount,
      subtotal,
      isOpen,
      setIsOpen
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
