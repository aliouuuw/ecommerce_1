import { Link } from "react-router-dom"
import { motion } from "framer-motion"

const collections = [
  {
    id: "women",
    title: "Women's Collection",
    subtitle: "Graceful silhouettes and intricate details",
    image: "https://images.unsplash.com/photo-1589465885857-44edb59bbff2?q=80&w=800&auto=format&fit=crop",
    link: "/shop?gender=women"
  },
  {
    id: "men",
    title: "Men's Collection",
    subtitle: "Traditional craftsmanship, modern fit",
    image: "https://images.unsplash.com/photo-1536244636800-a3f74db0f3cf?q=80&w=800&auto=format&fit=crop",
    link: "/shop?gender=men"
  },
  {
    id: "new",
    title: "New Arrivals",
    subtitle: "The latest seasonal pieces",
    image: "https://images.unsplash.com/photo-1620245020140-5b5cf9e1d882?q=80&w=800&auto=format&fit=crop",
    link: "/shop?collection=new"
  }
]

export function FeaturedCollections() {
  return (
    <section className="py-24 px-4 md:px-6 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">Discover the Collections</h2>
          <p className="text-muted-foreground text-lg">Curated pieces for every occasion</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Link to={collection.link} className="group block relative overflow-hidden aspect-4/5 bg-muted">
                <img 
                  src={collection.image} 
                  alt={collection.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <h3 className="text-2xl font-serif mb-2 transform transition-transform duration-500 group-hover:-translate-y-2">{collection.title}</h3>
                  <p className="text-sm text-white/80 opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    {collection.subtitle}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
