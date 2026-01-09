"use client"

import type { MenuItem } from "@/lib/menu-data"
import { Button } from "@/components/ui/button"
import { Trash2, X, Plus, Minus, Send } from "lucide-react"

type CartItem = MenuItem & { quantity: number }

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemove,
}: {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQuantity: (id: string, delta: number) => void
  onRemove: (id: string) => void
}) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleCheckout = () => {
    const message =
      `*New Order from Burger Station Website*\n` +
      `----------------------------------\n` +
      items.map((item) => `• ${item.name}\n  Qty: ${item.quantity} | Rs. ${item.price * item.quantity}`).join("\n\n") +
      `\n----------------------------------\n` +
      `*TOTAL: Rs. ${total}*\n\n` +
      `Please confirm my order. Thank you!`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/923392003612?text=${encodedMessage}`, "_blank")
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-zinc-950 h-full shadow-2xl flex flex-col border-l border-yellow-500/20">
        <div className="p-6 border-b border-yellow-500/20 flex items-center justify-between">
          <h2 className="text-xl font-bold text-yellow-500 uppercase italic">Your Order</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-zinc-400">
            <X className="w-6 h-6" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-20 text-zinc-500 uppercase tracking-widest text-sm">Your cart is empty</div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="w-16 h-16 bg-zinc-900 rounded-lg overflow-hidden flex-shrink-0 border border-zinc-800">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-white font-medium text-sm uppercase">{item.name}</h3>
                    <span className="text-yellow-500 font-bold text-sm">Rs. {item.price * item.quantity}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3 bg-zinc-900 rounded-full px-2 py-1 border border-zinc-800">
                      <button onClick={() => onUpdateQuantity(item.id, -1)} className="text-zinc-400 hover:text-white">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-white text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, 1)} className="text-zinc-400 hover:text-white">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-zinc-600 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-zinc-900/50 border-t border-yellow-500/20">
          <div className="flex justify-between mb-4">
            <span className="text-zinc-400 uppercase text-xs tracking-widest">Grand Total</span>
            <span className="text-yellow-500 font-black text-xl italic">Rs. {total}</span>
          </div>
          <Button
            className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase italic tracking-tighter h-14 text-lg gap-2"
            disabled={items.length === 0}
            onClick={handleCheckout}
          >
            <Send className="w-5 h-5" />
            Order via WhatsApp
          </Button>
        </div>
      </div>
    </div>
  )
}
