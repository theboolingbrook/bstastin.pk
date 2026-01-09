export type MenuItem = {
  id: string
  name: string
  price: number
  category: "Burgers" | "Beef" | "Twisters" | "Sliders" | "Appetizer" | "Fries"
  image: string
}

export const MENU_ITEMS: MenuItem[] = [
  // Burgers
  {
    id: "crispy-burger",
    name: "Crispy Burger",
    price: 640,
    category: "Burgers",
    image: "https://i.postimg.cc/1RbqxFd1/Whats-App-Image-2026-01-07-at-5-00-02-AM.jpg",
  },
  {
    id: "double-crispy",
    name: "Double Crispy",
    price: 790,
    category: "Burgers",
    image: "https://i.postimg.cc/Kvrv9gSV/Whats-App-Image-2026-01-07-at-4-57-52-AM.jpg",
  },
  {
    id: "grill-burger",
    name: "Grill Burger",
    price: 690,
    category: "Burgers",
    image: "https://i.postimg.cc/zDc982z1/Whats-App-Image-2026-01-07-at-2-33-25-AM.jpg",
  },
  {
    id: "crunchy-mozzarela",
    name: "Crunchy Mozzarela",
    price: 790,
    category: "Burgers",
    image: "https://i.postimg.cc/vZ2yjrPq/Whats-App-Image-2026-01-07-at-4-57-57-AM.jpg",
  },
  {
    id: "buffelo-burger",
    name: "Buffelo Burger",
    price: 690,
    category: "Burgers",
    image: "https://i.postimg.cc/VkCmq2RC/Whats-App-Image-2026-01-07-at-4-57-56-AM-(3).jpg",
  },

  // Beef
  {
    id: "classic-beef",
    name: "Classic Beef",
    price: 620,
    category: "Beef",
    image: "https://i.postimg.cc/8P1VzK9W/Whats-App-Image-2026-01-07-at-4-57-56-AM.jpg",
  },
  {
    id: "boom-beef",
    name: "Boom Beef",
    price: 650,
    category: "Beef",
    image: "https://i.postimg.cc/sxsb1x6M/Whats-App-Image-2026-01-07-at-4-57-52-AM-(1).jpg",
  },
  {
    id: "double-boom",
    name: "Double Boom",
    price: 930,
    category: "Beef",
    image: "https://i.postimg.cc/hjq53hqx/Whats-App-Image-2026-01-07-at-4-57-52-AM-(2).jpg",
  },
  {
    id: "truffle-beef",
    name: "Truffle Beef",
    price: 1090,
    category: "Beef",
    image: "https://i.postimg.cc/1X3MLq7c/Whats-App-Image-2026-01-07-at-4-57-58-AM.jpg",
  },
  {
    id: "cheesy-beef",
    name: "Cheesy Beef",
    price: 750,
    category: "Beef",
    image: "https://i.postimg.cc/CMRhMZqn/Whats-App-Image-2026-01-07-at-4-57-57-AM-(3).jpg",
  },

  // Twisters
  {
    id: "bbq-twister",
    name: "B.B.Q Twister",
    price: 590,
    category: "Twisters",
    image: "https://i.postimg.cc/nzDQMcjh/Whats-App-Image-2026-01-07-at-4-57-56-AM-(1).jpg",
  },
  {
    id: "flaming-twister",
    name: "Flaming Twister",
    price: 590,
    category: "Twisters",
    image: "https://i.postimg.cc/nzDQMcjh/Whats-App-Image-2026-01-07-at-4-57-56-AM-(1).jpg",
  },
  {
    id: "jalapeno-twister",
    name: "Jalapeno Twister",
    price: 650,
    category: "Twisters",
    image: "https://i.postimg.cc/nzDQMcjh/Whats-App-Image-2026-01-07-at-4-57-56-AM-(1).jpg",
  },

  // Sliders
  {
    id: "doritos-slider",
    name: "Doritos Slider",
    price: 760,
    category: "Sliders",
    image: "https://i.postimg.cc/7LC5QYNP/Whats-App-Image-2026-01-07-at-4-57-54-AM.jpg",
  },
  {
    id: "cheetos-slider",
    name: "Cheetos Slider",
    price: 760,
    category: "Sliders",
    image: "https://i.postimg.cc/6QGQfb9b/Whats-App-Image-2026-01-07-at-4-57-55-AM.jpg",
  },
  {
    id: "mix-slider",
    name: "Mix Slider",
    price: 790,
    category: "Sliders",
    image: "https://i.postimg.cc/ZKR4LsH0/Whats-App-Image-2026-01-07-at-4-57-54-AM-(1).jpg",
  },
  {
    id: "original-slider",
    name: "Original Slider",
    price: 660,
    category: "Sliders",
    image: "https://i.postimg.cc/N01c03Gq/Whats-App-Image-2026-01-07-at-4-57-55-AM-(2).jpg",
  },
  {
    id: "grill-slider",
    name: "Grill Slider",
    price: 720,
    category: "Sliders",
    image: "https://i.postimg.cc/BZPrwkkn/Gemini-Generated-Image-45bzrv45bzrv45bz.png",
  },
  {
    id: "valcano-slider",
    name: "Valcano Slider",
    price: 690,
    category: "Sliders",
    image: "https://i.postimg.cc/qMyVQfns/Whats-App-Image-2026-01-07-at-4-57-54-AM-(3).jpg",
  },

  // Appetizer
  {
    id: "dynamite-chicken",
    name: "Dynamite Chicken",
    price: 450,
    category: "Appetizer",
    image: "https://i.postimg.cc/XvvzRtZf/Whats-App-Image-2026-01-07-at-4-57-58-AM-(1).jpg",
  },
  {
    id: "chicken-strips-4",
    name: "4 Pcs Chicken Strips",
    price: 470,
    category: "Appetizer",
    image: "https://i.postimg.cc/wMYFjrBP/Whats-App-Image-2026-01-07-at-4-57-59-AM.jpg",
  },
  {
    id: "nuggets-6",
    name: "6 Pcs Nuggets",
    price: 330,
    category: "Appetizer",
    image: "https://i.postimg.cc/DyCRS532/Whats-App-Image-2026-01-07-at-4-57-55-AM-(6).jpg",
  },
  {
    id: "nuggets-9",
    name: "9 Pcs Nuggets",
    price: 390,
    category: "Appetizer",
    image: "https://i.postimg.cc/DyCRS532/Whats-App-Image-2026-01-07-at-4-57-55-AM-(6).jpg",
  },

  // Fries
  {
    id: "regular-fries",
    name: "Regular Fries",
    price: 340,
    category: "Fries",
    image: "https://i.postimg.cc/C1QfZW75/Whats-App-Image-2026-01-07-at-4-57-53-AM-(1).jpg",
  },
  {
    id: "cajun-fries",
    name: "Cajun Fries",
    price: 370,
    category: "Fries",
    image: "https://i.postimg.cc/C1QfZW75/Whats-App-Image-2026-01-07-at-4-57-53-AM-(1).jpg",
  },
  {
    id: "flame-fries",
    name: "Flame Fries",
    price: 440,
    category: "Fries",
    image: "https://i.postimg.cc/Vs0FqRt0/Whats-App-Image-2026-01-07-at-4-57-53-AM-(2).jpg",
  },
  {
    id: "dynamite-fries",
    name: "Dynamite Fries",
    price: 620,
    category: "Fries",
    image: "https://i.postimg.cc/dQC8k0MV/Whats-App-Image-2026-01-07-at-4-57-53-AM-(3).jpg",
  },
]

export const BRANCHES = [
  { name: "Satellite Town Branch", phone: "0307-1007097", address: "Satellite Town, Gujranwala" },
  { name: "Mumtaz Market Branch", phone: "0327-9100076", address: "Mumtaz Market, Gujranwala" },
]
