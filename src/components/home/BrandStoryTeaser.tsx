import { Link } from "react-router-dom"
import { motion } from "framer-motion"

export function BrandStoryTeaser() {
  return (
    <section className="py-32 px-4 md:px-6 bg-accent text-accent-foreground text-center">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm tracking-[0.2em] uppercase mb-8 text-primary font-medium">
            Our Philosophy
          </p>
          <h2 className="text-3xl md:text-5xl font-serif mb-10 leading-tight">
            "True luxury lies not just in what you wear, but in the heritage, craftsmanship, and story woven into every thread."
          </h2>
          <p className="text-muted-foreground md:text-lg mb-12 max-w-2xl mx-auto">
            At Maison Aura, we bridge the gap between traditional North African attire and contemporary luxury fashion. Every piece is a testament to centuries of artisanal knowledge, reimagined for today's discerning wearer.
          </p>
          <Link 
            to="/about"
            className="inline-block border-b border-primary pb-1 text-sm uppercase tracking-widest font-medium hover:text-primary transition-colors"
          >
            Discover Our Story
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
