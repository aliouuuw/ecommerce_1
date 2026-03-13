import { motion } from "framer-motion"
import { Mail, MapPin, Phone } from "lucide-react"

export default function ContactPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 pb-20 container mx-auto px-4 md:px-6"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif mb-4">Contact Us</h1>
          <p className="text-muted-foreground">We're here to assist you with any inquiries regarding our collections, sizing, or your order.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="font-serif text-2xl mb-6">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm uppercase tracking-wider mb-2">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    className="w-full bg-transparent border border-border p-3 focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm uppercase tracking-wider mb-2">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    className="w-full bg-transparent border border-border p-3 focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm uppercase tracking-wider mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-transparent border border-border p-3 focus:border-primary focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm uppercase tracking-wider mb-2">Subject</label>
                <select 
                  id="subject" 
                  className="w-full bg-transparent border border-border p-3 focus:border-primary focus:outline-none transition-colors appearance-none rounded-none"
                >
                  <option value="general">General Inquiry</option>
                  <option value="order">Order Status</option>
                  <option value="sizing">Sizing & Fit</option>
                  <option value="returns">Returns & Exchanges</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm uppercase tracking-wider mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full bg-transparent border border-border p-3 focus:border-primary focus:outline-none transition-colors resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-black text-white py-4 text-sm uppercase tracking-widest font-medium hover:bg-primary transition-colors"
              >
                Submit Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-muted p-8 md:p-12 h-fit">
            <h2 className="font-serif text-2xl mb-8">Get in Touch</h2>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm uppercase tracking-wider font-medium mb-1">Email</h3>
                  <p className="text-muted-foreground mb-2">Our team aims to respond within 24 hours.</p>
                  <a href="mailto:concierge@maisonaura.com" className="hover:text-primary transition-colors">
                    concierge@maisonaura.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm uppercase tracking-wider font-medium mb-1">Phone</h3>
                  <p className="text-muted-foreground mb-2">Mon-Fri from 9am to 6pm CET.</p>
                  <a href="tel:+33123456789" className="hover:text-primary transition-colors">
                    +33 1 23 45 67 89
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm uppercase tracking-wider font-medium mb-1">Showroom</h3>
                  <p className="text-muted-foreground">
                    By appointment only.<br />
                    123 Rue du Faubourg Saint-Honoré<br />
                    75008 Paris, France
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
