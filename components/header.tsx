"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, Search, ShoppingBag, X, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Desktop navigation */}
        <div className="hidden lg:flex lg:gap-x-8">
          <Link
            href="#shop"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors tracking-wide uppercase"
          >
            Shop
          </Link>
          <Link
            href="#collections"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors tracking-wide uppercase"
          >
            Collections
          </Link>
          <Link
            href="#new"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors tracking-wide uppercase"
          >
            New Arrivals
          </Link>
        </div>

        {/* Logo */}
        <Link href="/" className="flex-1 lg:flex-none text-center">
          <h1 className="font-serif text-2xl md:text-3xl font-medium tracking-tight text-foreground">
            Shakinas
          </h1>
        </Link>

        {/* Right side actions */}
        <div className="flex items-center gap-x-2 lg:gap-x-4">
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden lg:flex" aria-label="Account">
            <User className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative" aria-label="Shopping bag">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-accent text-[10px] font-medium text-accent-foreground flex items-center justify-center">
              0
            </span>
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border">
          <div className="px-6 py-4 flex flex-col gap-4">
            <Link
              href="#shop"
              className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors tracking-wide uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop
            </Link>
            <Link
              href="#collections"
              className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors tracking-wide uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              Collections
            </Link>
            <Link
              href="#new"
              className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors tracking-wide uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              New Arrivals
            </Link>
            <Link
              href="#account"
              className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors tracking-wide uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              Account
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
