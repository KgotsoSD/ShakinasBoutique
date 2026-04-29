"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    quote: "The quality and attention to detail in every piece I&apos;ve purchased has been exceptional. Shakinas Boutique has become my go-to for elegant, timeless fashion.",
    author: "Sarah M.",
    location: "New York",
  },
  {
    quote: "Finally, a boutique that understands modern elegance. The customer service is impeccable, and the pieces always exceed my expectations.",
    author: "Emily R.",
    location: "Los Angeles",
  },
  {
    quote: "I love how each garment feels like it was made just for me. The curated selection makes shopping effortless and enjoyable.",
    author: "Jessica L.",
    location: "Chicago",
  },
]

export function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="px-6 py-24 lg:px-8 bg-card">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-8">
          What Our Customers Say
        </p>

        <div className="relative min-h-[200px] flex items-center justify-center">
          <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl font-medium leading-relaxed text-foreground mb-8">
            &ldquo;{testimonials[currentIndex].quote}&rdquo;
          </blockquote>
        </div>

        <div className="mb-8">
          <p className="font-medium text-foreground">
            {testimonials[currentIndex].author}
          </p>
          <p className="text-sm text-muted-foreground">
            {testimonials[currentIndex].location}
          </p>
        </div>

        <div className="flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-foreground" : "bg-border"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
