export type Product = {
  id: string
  name: string
  category: string
  price: number
}

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Wireless Mouse', category: 'Electronics', price: 29.99 },
  { id: '2', name: 'USB-C Cable', category: 'Electronics', price: 12.5 },
  { id: '3', name: 'Desk Lamp', category: 'Home', price: 45 },
  { id: '4', name: 'Notebook Set', category: 'Office', price: 18.75 },
  { id: '5', name: 'Bluetooth Speaker', category: 'Electronics', price: 79.99 },
  { id: '6', name: 'Coffee Mug', category: 'Home', price: 9.99 },
  { id: '7', name: 'Standing Desk', category: 'Office', price: 399 },
  { id: '8', name: 'Mechanical Keyboard', category: 'Electronics', price: 129 },
  { id: '9', name: 'Throw Pillow', category: 'Home', price: 24 },
  { id: '10', name: 'Stapler', category: 'Office', price: 7.5 },
  { id: '11', name: 'Monitor Arm', category: 'Electronics', price: 89 },
  { id: '12', name: 'Air Purifier', category: 'Home', price: 199 },
  { id: '13', name: 'Whiteboard', category: 'Office', price: 55 },
  { id: '14', name: 'Webcam HD', category: 'Electronics', price: 69 },
  { id: '15', name: 'Plant Pot', category: 'Home', price: 15 },
  { id: '16', name: 'File Cabinet', category: 'Office', price: 140 },
  { id: '17', name: 'SSD 1TB', category: 'Electronics', price: 99.99 },
  { id: '18', name: 'Bath Towel', category: 'Home', price: 22 },
  { id: '19', name: 'Desk Organizer', category: 'Office', price: 19 },
  { id: '20', name: 'Noise-Canceling Headphones', category: 'Electronics', price: 249 },
  { id: '21', name: 'Wall Clock', category: 'Home', price: 35 },
  { id: '22', name: 'Paper Shredder', category: 'Office', price: 85 },
  { id: '23', name: 'Tablet Stand', category: 'Electronics', price: 27 },
  { id: '24', name: 'Vacuum Mini', category: 'Home', price: 59 },
  { id: '25', name: 'Label Maker', category: 'Office', price: 44 },
  { id: '26', name: 'Power Strip', category: 'Electronics', price: 21 },
  { id: '27', name: 'Curtain Set', category: 'Home', price: 48 },
  { id: '28', name: 'Ergonomic Chair', category: 'Office', price: 320 },
  { id: '29', name: 'Smart Plug', category: 'Electronics', price: 16 },
  { id: '30', name: 'Dinnerware Set', category: 'Home', price: 62 },
]

export const CATEGORIES = ['All', 'Electronics', 'Home', 'Office'] as const
