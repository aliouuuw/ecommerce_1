import { motion } from "framer-motion"

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 pb-20"
    >
      {/* Hero Section */}
      <section className="container mx-auto px-4 md:px-6 mb-24 md:mb-32">
        <div className="max-w-4xl mx-auto text-center mt-12 mb-16">
          <h1 className="text-4xl md:text-6xl font-serif mb-6">Heritage Reimagined</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Maison Aura was born from a desire to celebrate the rich sartorial traditions of North Africa while speaking to the modern luxury sensibility.
          </p>
        </div>
        
        <div className="relative aspect-21/9 md:aspect-21/7 bg-muted w-full overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1589465885857-44edb59bbff2?q=80&w=2000&auto=format&fit=crop" 
            alt="Maison Aura Brand Story" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-accent text-accent-foreground py-24 px-4 md:px-6 mb-24 md:mb-32">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="order-2 md:order-1"
            >
              <h2 className="text-3xl md:text-5xl font-serif mb-6">Our Philosophy</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  We believe that true elegance is timeless. It isn't chased; it's inherited, refined, and passed down. Every abaya and jelaba we create is a dialogue between past and present.
                </p>
                <p>
                  By sourcing the finest fabrics globally—from fluid Japanese crepes to structured English wools—we elevate traditional silhouettes into contemporary masterpieces without losing their essence.
                </p>
              </div>
            </motion.div>
            
            <div className="order-1 md:order-2 aspect-square md:aspect-4/5 bg-muted relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1620245020140-5b5cf9e1d882?q=80&w=1000&auto=format&fit=crop" 
                alt="Craftsmanship" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="container mx-auto px-4 md:px-6 mb-24 md:mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="text-primary text-4xl mb-4 font-serif">01</div>
            <h3 className="text-xl font-serif mb-4">The Sourcing</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We travel the world to find textiles that offer the perfect drape, breathability, and structure required for our designs.
            </p>
          </div>
          <div className="text-center">
            <div className="text-primary text-4xl mb-4 font-serif">02</div>
            <h3 className="text-xl font-serif mb-4">The Craft</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Our master artisans (maalems) hand-finish every piece, applying intricate sfifa braiding and aqaad detailing using techniques perfected over generations.
            </p>
          </div>
          <div className="text-center">
            <div className="text-primary text-4xl mb-4 font-serif">03</div>
            <h3 className="text-xl font-serif mb-4">The Fit</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Traditional garments often favor one-size-fits-all. We've revolutionized the cut, offering precise sizing that respects modesty while flattering the form.
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
