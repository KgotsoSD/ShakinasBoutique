"use client"

import Link from "next/link"
import Image from "next/image"

const categories = [
  {
    name: "Dresses",
    count: "24 Products",
    image: "/images/category-dresses.jpg",
    href: "#dresses",
  },
  {
    name: "Tops",
    count: "32 Products",
    image: "/images/category-tops.jpg",
    href: "#tops",
  },
  {
    name: "Bottoms",
    count: "18 Products",
    image: "/images/category-bottoms.jpg",
    href: "#bottoms",
  },
]

export function CategoriesSection() {
  return (
    <section id="collections" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Browse By
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-foreground">
            Shop Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative aspect-[3/4] overflow-hidden bg-muted"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/20 transition-opacity duration-300 group-hover:bg-foreground/30" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-card">
                <h3 className="font-serif text-3xl md:text-4xl font-medium mb-2">
                  {category.name}
                </h3>
                <p className="text-sm tracking-wide opacity-90">
                  {category.count}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
