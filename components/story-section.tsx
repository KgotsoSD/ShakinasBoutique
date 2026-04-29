import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function StorySection() {
  return (
    <section id="story" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden bg-muted">
            <Image
              src="/images/story.jpg"
              alt="Our boutique story"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="lg:py-12">
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-foreground mb-8 leading-tight">
              Crafted with passion, worn with confidence
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                At Shakinas Boutique, we believe fashion is more than clothing—it&apos;s a form of 
                self-expression. Founded with a vision to bring curated, timeless pieces to 
                the modern woman, we source garments that embody quality, elegance, and 
                sustainability.
              </p>
              <p>
                Each piece in our collection is carefully selected to ensure it meets our 
                standards of craftsmanship and style. We work with artisans and designers 
                who share our commitment to creating beautiful, long-lasting fashion.
              </p>
            </div>
            <Link
              href="#about"
              className="inline-flex items-center mt-8 text-sm font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground transition-colors tracking-wide"
            >
              Learn More About Us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
