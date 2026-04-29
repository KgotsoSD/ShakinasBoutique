"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  {
    id: 1,
    name: "Silk Midi Dress",
    price: 185,
    image: "/images/product-1.jpg",
    href: "#product-1",
    isNew: true,
  },
  {
    id: 2,
    name: "Cashmere Cardigan",
    price: 220,
    image: "/images/product-2.jpg",
    href: "#product-2",
    isNew: false,
  },
  {
    id: 3,
    name: "Tailored Trousers",
    price: 145,
    image: "/images/product-3.jpg",
    href: "#product-3",
    isNew: true,
  },
  {
    id: 4,
    name: "Linen Blouse",
    price: 98,
    image: "/images/product-4.jpg",
    href: "#product-4",
    isNew: false,
  },
]

export function FeaturedProducts() {
  return (
    <section id="shop" className="px-6 py-24 lg:px-8 bg-card">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Handpicked For You
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-foreground">
              Featured Pieces
            </h2>
          </div>
          <Link
            href="#all-products"
            className="mt-6 md:mt-0 text-sm font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground transition-colors tracking-wide"
          >
            View All Products
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product) => (
            <div key={product.id} className="group">
              <Link href={product.href} className="block relative aspect-[3/4] overflow-hidden bg-muted mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {product.isNew && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-foreground text-background text-xs tracking-wider uppercase">
                    New
                  </span>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 bg-background/80 hover:bg-background opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={`Add ${product.name} to wishlist`}
                >
                  <Heart className="h-4 w-4" />
                </Button>
                <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button className="w-full" size="sm">
                    Quick Add
                  </Button>
                </div>
              </Link>
              <Link href={product.href}>
                <h3 className="font-medium text-foreground mb-1 group-hover:text-muted-foreground transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  ${product.price}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
