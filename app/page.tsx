"use client"

import Link from "next/link"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { CartDrawer } from "@/components/cart-drawer"
import { MENU_ITEMS, BRANCHES, type MenuItem } from "@/lib/menu-data"
import { Button } from "@/components/ui/button"
import { Plus, Phone, MapPin, Instagram, Facebook } from "lucide-react"

export default function Home() {
  const [cart, setCart] = useState<(MenuItem & { quantity: number })[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string>("Burgers")

  const addToCart = (item: MenuItem) => {
    setCart((current) => {
      const existing = current.find((i) => i.id === item.id)
      if (existing) {
        return current.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
      }
      return [...current, { ...item, quantity: 1 }]
    })
    setIsCartOpen(true)
  }

  const getItemQuantity = (id: string) => {
    return cart.find((i) => i.id === id)?.quantity || 0
  }

  const updateQuantity = (id: string, delta: number) => {
    setCart((current) => {
      const existing = current.find((i) => i.id === id)
      if (existing) {
        const newQty = existing.quantity + delta
        if (newQty <= 0) {
          return current.filter((i) => i.id !== id)
        }
        return current.map((i) => (i.id === id ? { ...i, quantity: newQty } : i))
      }
      if (delta > 0) {
        const item = MENU_ITEMS.find((i) => i.id === id)
        if (item) return [...current, { ...item, quantity: 1 }]
      }
      return current
    })
  }

  const removeItem = (id: string) => {
    setCart((current) => current.filter((item) => item.id !== id))
  }

  const categories = ["Burgers", "Beef", "Twisters", "Sliders", "Appetizer", "Fries"] as const

  return (
    <div className="min-h-screen bg-black text-white selection:bg-yellow-500/30 font-sans">
      <Navbar cartCount={cart.reduce((s, i) => s + i.quantity, 0)} onCartClick={() => setIsCartOpen(true)} />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeItem}
      />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 md:py-20"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2000&auto=format&fit=crop"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
        </div>

        <div className="container relative z-10 px-4 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
            Now Serving Gujranwala
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black italic uppercase tracking-tighter leading-[0.85] mb-8 max-w-5xl mx-auto text-balance">
            <span className="block text-white drop-shadow-2xl">Handcrafted</span>
            <span className="block text-yellow-500 drop-shadow-2xl">Burgers</span>
          </h1>
          <p className="max-w-2xl mx-auto text-zinc-200 text-lg md:text-xl font-bold mb-10 uppercase tracking-widest drop-shadow-md">
            Premium Ingredients • Urban Vibes • Legendary Taste
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase italic tracking-tighter h-14 px-10 text-lg"
              onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
            >
              Order Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 hover:bg-white/10 text-white font-black uppercase italic tracking-tighter h-14 px-10 text-lg bg-transparent"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Visit Us
            </Button>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-zinc-950">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 text-center md:text-left">
            <div>
              <h2 className="text-6xl font-black italic uppercase tracking-tighter text-yellow-500 mb-4">
                The Station Menu
              </h2>
              <p className="text-zinc-500 uppercase tracking-widest text-sm">
                Fuel your cravings with our elite selection
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setActiveCategory(category)}
                variant={activeCategory === category ? "default" : "outline"}
                className={`h-12 px-8 uppercase italic font-black tracking-tighter transition-all rounded-none ${
                  activeCategory === category
                    ? "bg-yellow-500 text-black border-yellow-500"
                    : "bg-transparent text-zinc-500 border-zinc-800 hover:border-yellow-500 hover:text-yellow-500"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MENU_ITEMS.filter((item) => item.category === activeCategory).map((item) => {
              const quantity = getItemQuantity(item.id)
              return (
                <div
                  key={item.id}
                  className="group relative bg-zinc-900 border border-zinc-800 p-6 rounded-2xl transition-all duration-500 hover:border-yellow-500/50"
                >
                  <div className="aspect-square mb-6 overflow-hidden rounded-xl bg-black relative">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-yellow-500 text-black font-black italic px-3 py-1 text-sm rounded-md shadow-lg">
                      Rs. {item.price}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold uppercase italic tracking-tighter text-white mb-2">{item.name}</h4>
                  <p className="text-zinc-500 text-xs font-light mb-6 uppercase tracking-wider">
                    {item.category === "Beef"
                      ? "Prime beef, signature station sauce, toasted artisan bun."
                      : item.category === "Appetizer"
                        ? "Fresh appetizers, perfect for sharing."
                        : "Premium chicken, crisp lettuce, melted cheese, signature blend."}
                  </p>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-800/50">
                    <div className="text-2xl font-black italic text-yellow-500">Rs. {item.price}</div>
                    <Button
                      onClick={() => addToCart(item)}
                      size="icon"
                      className="w-12 h-12 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black shadow-[0_0_20px_rgba(234,179,8,0.3)] transition-all hover:scale-110 active:scale-95 group-hover:rotate-90 duration-300"
                    >
                      <Plus className="w-6 h-6 stroke-[3]" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="about" className="py-24 bg-black overflow-hidden relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl" />
              <h2 className="text-6xl font-black italic uppercase tracking-tighter text-yellow-500 mb-8 relative">
                Our Story
              </h2>
              <div className="space-y-6 text-zinc-400 text-lg uppercase tracking-wide font-light leading-relaxed">
                <p>
                  Born from a passion for the perfect patty, Burger Station started with a simple mission: to redefine
                  the burger experience in Gujranwala.
                </p>
                <p>
                  We don't just flip burgers; we engineer flavor profiles. Every sauce is signature, every bun is
                  perfectly toasted, and every bite is a testament to our commitment to gourmet excellence.
                </p>
                <div className="pt-8 grid grid-cols-2 gap-8">
                  <div>
                    <span className="block text-3xl font-black text-white italic">100%</span>
                    <span className="text-xs text-yellow-500 tracking-[0.3em]">Fresh Meat</span>
                  </div>
                  <div>
                    <span className="block text-3xl font-black text-white italic">Urban</span>
                    <span className="text-xs text-yellow-500 tracking-[0.3em]">Environment</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative aspect-square">
              <div className="absolute inset-0 border-4 border-yellow-500/20 translate-x-4 translate-y-4 rounded-3xl" />
              <img
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1965&auto=format&fit=crop"
                alt="Burger Craft"
                className="w-full h-full object-cover rounded-3xl relative"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About/Branches Section */}
      <section id="contact" className="py-24 border-t border-yellow-500/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl font-black italic uppercase tracking-tighter text-yellow-500 mb-8">
                Our Station
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-10 uppercase tracking-wide font-light">
                Located in the heart of Gujranwala, Burger Station is where urban street food meets gourmet excellence.
                We believe in bold flavors, messy burgers, and unforgettable experiences.
              </p>
              <div className="flex gap-4">
                <Link href="https://www.facebook.com/share/1Bd9Pfm6Kg/" target="_blank">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full w-12 h-12 border-white/10 hover:border-yellow-500/50 hover:text-yellow-500 bg-transparent"
                  >
                    <Facebook />
                  </Button>
                </Link>
                <Link href="https://www.instagram.com/bstation.pk?igsh=MXJzZ3dkdG53eW5qYw==" target="_blank">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full w-12 h-12 border-white/10 hover:border-yellow-500/50 hover:text-yellow-500 bg-transparent"
                  >
                    <Instagram />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {BRANCHES.map((branch) => (
                <div
                  key={branch.name}
                  className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:border-yellow-500/30 transition-colors"
                >
                  <div>
                    <h3 className="text-xl font-bold uppercase italic tracking-tighter text-yellow-500 mb-2">
                      {branch.name}
                    </h3>
                    <div className="flex items-center gap-2 text-zinc-500 mb-1">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm uppercase tracking-wider">{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-300">
                      <Phone className="w-4 h-4 text-yellow-500" />
                      <span className="font-mono tracking-tighter">{branch.phone}</span>
                    </div>
                  </div>
                  <Link href={`tel:${branch.phone.replace(/-/g, "")}`}>
                    <Button className="bg-white/5 hover:bg-yellow-500 hover:text-black text-white px-8 uppercase italic font-black transition-all">
                      Call Now
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 bg-black">
        <div className="container mx-auto px-4 text-center">
          <p className="text-zinc-600 uppercase text-[10px] tracking-[0.4em] font-medium">
            &copy; 2025 BURGER STATION GUJRANWALA. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  )
}
