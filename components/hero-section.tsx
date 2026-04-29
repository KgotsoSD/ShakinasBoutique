import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 py-24 text-center">
      {/* Background subtle pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(0,0,0,0.02)_0%,transparent_50%)]" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6">
          New Season Collection
        </p>
        
        <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-[0.95] tracking-tight text-foreground mb-8 text-balance">
          Timeless elegance
          <br />
          meets modern style
        </h2>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
          Discover curated fashion pieces that blend sophistication with contemporary design. 
          Each piece tells a story of craftsmanship and attention to detail.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="min-w-[200px] h-14 text-base tracking-wide">
            <Link href="#shop">
              Shop Collection
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="min-w-[200px] h-14 text-base tracking-wide">
            <Link href="#story">
              Our Story
            </Link>
          </Button>
        </div>
      </div>

      {/* Side decorative elements */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4">
        <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground rotate-[-90deg] whitespace-nowrap">
          Scroll to explore
        </span>
        <div className="w-px h-16 bg-border" />
      </div>
    </section>
  )
}
