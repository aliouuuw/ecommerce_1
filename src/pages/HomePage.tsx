import { HeroSection } from "@/components/home/HeroSection"
import { FeaturedCollections } from "@/components/home/FeaturedCollections"
import { BestsellersStrip } from "@/components/home/BestsellersStrip"
import { BrandStoryTeaser } from "@/components/home/BrandStoryTeaser"
import { motion } from "framer-motion"

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex flex-col"
    >
      <HeroSection />
      <FeaturedCollections />
      <BestsellersStrip />
      <BrandStoryTeaser />
    </motion.div>
  )
}
