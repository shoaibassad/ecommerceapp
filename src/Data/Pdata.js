const products = [
  {
    id: 1,
    name: "Classic White T-Shirt",
    price: 1200,
    description: "Soft cotton T-shirt perfect for daily wear.",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1714070700737-24acfe6b957c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHNoaXJ0c3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 2,
    name: "Blue Denim Jeans",
    price: 2500,
    description: "Stretchable and stylish blue jeans.",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1714143164510-7833c904d8c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJsdWUlMjBqZWFuc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 3,
    name: "Running Sneakers",
    price: 4000,
    description: "Comfortable sneakers for sports and casual wear.",
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1714143164510-7833c904d8c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJsdWUlMjBqZWFuc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 4,
    name: "Leather Wallet",
    price: 1800,
    description: "Durable leather wallet with compartments.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1664286074240-d7059e004dff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGxlYXRoaGVyJTIwYmVsdHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 5,
    name: "Black Baseball Cap",
    price: 600,
    description: "Stylish black cap for sun protection.",
    category: "Accessories",
    image: "https://plus.unsplash.com/premium_photo-1680859126205-1c593bb4f9e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FwfGVufDB8fDB8fHww"
  },
  {
    id: 6,
    name: "Digital Watch",
    price: 3500,
    description: "Multi-function waterproof digital wristwatch.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1626793167849-9d7c65d0932d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGlnaXRhbCUyMHdhdGNofGVufDB8fDB8fHww"
  },
  {
    id: 7,
    name: "Wireless Earbuds",
    price: 5000,
    description: "Noise-cancelling wireless earbuds with long battery life.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1626793167849-9d7c65d0932d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGlnaXRhbCUyMHdhdGNofGVufDB8fDB8fHww"
  },
  {
    id: 8,
    name: "Laptop Backpack",
    price: 2800,
    description: "Spacious backpack with laptop compartment.",
    category: "Bags",
    image: "https://images.unsplash.com/photo-1626793167849-9d7c65d0932d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGlnaXRhbCUyMHdhdGNofGVufDB8fDB8fHww"
  },
  {
    id: 9,
    name: "Sunglasses",
    price: 1000,
    description: "UV-protected stylish sunglasses.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1626793167849-9d7c65d0932d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGlnaXRhbCUyMHdhdGNofGVufDB8fDB8fHww"
  },
  {
    id: 10,
    name: "Cotton Hoodie",
    price: 2200,
    description: "Warm and soft cotton hoodie for winters.",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aG9kZGllfGVufDB8fDB8fHww"
  },
  {
    id: 11,
    name: "Fitness Band",
    price: 3200,
    description: "Track steps, heart rate, and sleep with this smart band.",
    category: "Electronics",
    image: "https://plus.unsplash.com/premium_photo-1723867286606-13067d7ec506?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fGZpdG5lc3MlMjBicmFuZHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 12,
    name: "Casual Shirt",
    price: 1500,
    description: "Smart casual shirt for office or parties.",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1715532485865-9e2f720c4107?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2F1c2FsJTIwc2hpcnRzfGVufDB8fDB8fHww"
  },
  {
    id: 13,
    name: "Leather Belt",
    price: 900,
    description: "Classic brown belt made from pure leather.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1664286074176-5206ee5dc878?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVhdGhlciUyMGJlbHR8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 14,
    name: "Formal Shoes",
    price: 3500,
    description: "Elegant formal shoes for meetings and events.",
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1668069226492-508742b03147?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm9ybWFsJTIwc2hvZXN8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 15,
    name: "Power Bank 10000mAh",
    price: 2400,
    description: "Fast-charging portable power bank for all devices.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBvd2VyJTIwYmFua3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 16,
    name: "Cotton Socks Pack",
    price: 500,
    description: "Pack of 3 soft cotton socks.",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1613151848917-80e67f421fff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHNvY2tzfGVufDB8fDB8fHww"
  },
  {
    id: 17,
    name: "Mini Bluetooth Speaker",
    price: 1800,
    description: "Portable speaker with amazing sound quality.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1613151848917-80e67f421fff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHNvY2tzfGVufDB8fDB8fHww"
  },
  {
    id: 18,
    name: "Crossbody Bag",
    price: 1600,
    description: "Trendy bag perfect for carrying essentials.",
    category: "Bags",
    image: "https://images.unsplash.com/photo-1613151848917-80e67f421fff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHNvY2tzfGVufDB8fDB8fHww"
  },
  {
    id: 19,
    name: "Jogger Pants",
    price: 1900,
    description: "Stretchable and comfortable joggers for workouts.",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1696889450800-e94ec7a32206?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dHJvdXNlciUyMHBhbnRzfGVufDB8fDB8fHww"
  },
  {
    id: 20,
    name: "Gaming Mouse",
    price: 2700,
    description: "https://images.unsplash.com/photo-1629121291243-7b5e885cce9b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z2FtaW5nJTIwbW91c2V8ZW58MHx8MHx8fDA%3D",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1629121291243-7b5e885cce9b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z2FtaW5nJTIwbW91c2V8ZW58MHx8MHx8fDA%3D"
  }
];

export default products;

