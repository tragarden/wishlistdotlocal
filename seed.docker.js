const { addItem, getAll } = require('./database')

if (getAll().length > 0) {
  console.log('Database already has data, skipping seed.')
  process.exit(0)
}

const items = [
  {
    name: 'Pwnagotchi',
    category: 'Security/Learning',
    priority: 'High',
    price: 65,
    retailer: 'Other',
    status: 'Wishlist',
    url: 'https://pwnagotchi.ai',
    camel: '',
    notes: 'Autonomous WiFi handshake collector running on Pi Zero W. Gets smarter over time. Basically a Tamagotchi for hackers.'
  },
  {
    name: 'Bambu Lab A1 Mini',
    category: 'DIY/Projects',
    priority: 'Medium',
    price: 299,
    retailer: 'Other',
    status: 'Wishlist',
    url: 'https://bambulab.com/en/a1-mini',
    camel: '',
    notes: 'Compact multi-color 3D printer. Perfect for printing enclosures, mounts, and cursed little figurines.'
  }
]

items.forEach(item => addItem(item))
console.log(`Seeded ${items.length} sample items`)
