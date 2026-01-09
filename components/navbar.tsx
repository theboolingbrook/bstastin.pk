"use client"

import Link from "next/link"
import { Facebook, Instagram, ShoppingCart, MenuIcon, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function Navbar({ cartCount, onCartClick }: { cartCount: number; onCartClick: () => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Close mobile menu on scroll or resize
  useEffect(() => {
    const handleScroll = () => setIsMobileMenuOpen(false)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className="fixed top-0 w-full z-[100] bg-black/80 backdrop-blur-md border-b border-yellow-500/20">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="https://i.postimg.cc/Pq5Y5ZGJ/Whats-App-Image-2026-01-10-at-12-51-42-AM.jpg"
            alt="Burger Station Logo"
            className="w-10 h-10 object-contain"
          />
          <span className="font-bold text-xl tracking-tighter text-yellow-500 uppercase italic">Burger Station</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-zinc-400">
          <Link href="#home" className="hover:text-yellow-500 transition-colors">
            Home
          </Link>
          <Link href="#menu" className="hover:text-yellow-500 transition-colors">
            Menu
          </Link>
          <Link href="#about" className="hover:text-yellow-500 transition-colors">
            About
          </Link>
          <Link href="#gallery" className="hover:text-yellow-500 transition-colors">
            Gallery
          </Link>
          <Link href="#contact" className="hover:text-yellow-500 transition-colors">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="https://www.facebook.com/share/1Bd9Pfm6Kg/"
              target="_blank"
              className="text-zinc-400 hover:text-blue-500 transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </Link>
            <Link
              href="https://www.instagram.com/bstation.pk?igsh=MXJzZ3dkdG53eW5qYw=="
              target="_blank"
              className="text-zinc-400 hover:text-pink-500 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </Link>
          </div>

          <Button variant="ghost" className="relative p-2 text-yellow-500" onClick={onCartClick}>
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Button>

          {/* Mobile Nav Toggle */}
          <Button
            variant="ghost"
            className="md:hidden text-yellow-500 hover:bg-yellow-500/10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <MenuIcon />}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-0 top-20 bg-black z-[90] md:hidden transition-all duration-300 ease-in-out",
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none",
        )}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 text-2xl font-black italic uppercase tracking-tighter">
          <Link
            href="#home"
            className="text-white hover:text-yellow-500 transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="#menu"
            className="text-white hover:text-yellow-500 transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Menu
          </Link>
          <Link
            href="#about"
            className="text-white hover:text-yellow-500 transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="#contact"
            className="text-white hover:text-yellow-500 transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact
          </Link>
          <div className="flex items-center gap-6 pt-8">
            <Link
              href="https://www.facebook.com/share/1Bd9Pfm6Kg/"
              target="_blank"
              className="text-zinc-400 hover:text-blue-500 transition-colors"
            >
              <Facebook className="w-8 h-8" />
            </Link>
            <Link
              href="https://www.instagram.com/bstation.pk?igsh=MXJzZ3dkdG53eW5qYw=="
              target="_blank"
              className="text-zinc-400 hover:text-pink-500 transition-colors"
            >
              <Instagram className="w-8 h-8" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
