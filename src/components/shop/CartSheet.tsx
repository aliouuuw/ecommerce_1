import { useCart } from "@/lib/cart-context"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Minus, Plus, X } from "lucide-react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"

export function CartSheet() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, subtotal, itemCount } = useCart()

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0 border-l border-border bg-background">
        <SheetHeader className="p-6 border-b border-border text-left">
          <SheetTitle className="font-serif text-2xl font-normal flex items-center justify-between">
            Shopping Bag ({itemCount})
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto hide-scrollbar p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
              <p className="text-muted-foreground">Your bag is currently empty.</p>
              <button 
                onClick={() => setIsOpen(false)}
                className="border-b border-primary pb-1 text-sm uppercase tracking-widest font-medium hover:text-primary transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div 
                    key={`${item.product.id}-${item.size}`}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    className="flex gap-4 group"
                  >
                    <Link 
                      to={`/product/${item.product.id}`}
                      onClick={() => setIsOpen(false)}
                      className="w-24 h-32 shrink-0 bg-muted overflow-hidden block"
                    >
                      <img 
                        src={item.product.images[0]} 
                        alt={item.product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <div className="flex flex-col flex-1 py-1">
                      <div className="flex justify-between items-start mb-1">
                        <Link 
                          to={`/product/${item.product.id}`}
                          onClick={() => setIsOpen(false)}
                          className="font-serif text-lg hover:text-primary transition-colors line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <button 
                          onClick={() => removeItem(item.product.id, item.size)}
                          className="text-muted-foreground hover:text-destructive transition-colors p-1"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      
                      <p className="text-muted-foreground text-sm mb-4">Size: {item.size}</p>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center border border-border w-fit">
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                            className="p-2 hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                            className="p-2 hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <p className="font-medium">${item.product.price * item.quantity}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border p-6 bg-muted/30">
            <div className="flex justify-between mb-6 text-lg font-medium">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Shipping and taxes calculated at checkout.
            </p>
            <button className="w-full bg-black text-white py-4 text-sm uppercase tracking-widest font-medium hover:bg-primary transition-colors relative overflow-hidden group">
              <span className="relative z-10">Checkout</span>
              <div className="absolute inset-0 bg-primary transform scale-y-0 origin-bottom transition-transform duration-300 group-hover:scale-y-100" />
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
