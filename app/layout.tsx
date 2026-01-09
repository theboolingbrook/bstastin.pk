import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Burger Station Gujranwala | The Ultimate Flavor Station",
  description:
    "Experience the best burgers, beef sliders, and loaded fries in Gujranwala. Order online via WhatsApp for fast delivery.",
  generator: "v0.app",
  icons: {
    icon: "/images/whatsapp-20image-202025-12-30-20at-202.jpeg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-black text-white`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
