export type Pizza = {
  id: string
  name: string
  description: string
  price: number
  emoji: string
  tags: Array<'veggie' | 'spicy' | 'classic' | 'new'>
}

export const pizzas: Pizza[] = [
  {
    id: 'margherita',
    name: 'Margherita',
    description:
      'San Marzano tomato, fior di latte mozzarella, fresh basil, extra-virgin olive oil.',
    price: 12.5,
    emoji: '🍕',
    tags: ['classic', 'veggie'],
  },
  {
    id: 'pepperoni',
    name: 'Pepperoni Picante',
    description:
      'Double-layered pepperoni, mozzarella, tomato, chili honey drizzle.',
    price: 14.0,
    emoji: '🌶️',
    tags: ['classic', 'spicy'],
  },
  {
    id: 'prosciutto',
    name: 'Prosciutto & Rocket',
    description:
      'Prosciutto di Parma, rocket, shaved Grana Padano, lemon zest.',
    price: 16.5,
    emoji: '🥬',
    tags: ['new'],
  },
  {
    id: 'diavola',
    name: 'Diavola',
    description:
      'Spicy nduja, soppressata, chili flakes, smoked mozzarella, red onion.',
    price: 15.0,
    emoji: '🔥',
    tags: ['spicy'],
  },
  {
    id: 'funghi',
    name: 'Quattro Funghi',
    description:
      'Four-mushroom medley, truffle oil, taleggio, thyme, garlic confit.',
    price: 15.5,
    emoji: '🍄',
    tags: ['veggie'],
  },
  {
    id: 'hawaiian',
    name: 'Sweet Heat Hawaiian',
    description:
      'Pineapple, smoked ham, jalapeño, mozzarella, BBQ glaze. Yes, really.',
    price: 14.5,
    emoji: '🍍',
    tags: ['new', 'spicy'],
  },
  {
    id: 'quattro-formaggi',
    name: 'Quattro Formaggi',
    description:
      'Mozzarella, gorgonzola, taleggio, Grana Padano, cracked pepper, honey.',
    price: 15.0,
    emoji: '🧀',
    tags: ['veggie', 'classic'],
  },
  {
    id: 'veggie-garden',
    name: 'Garden Veggie',
    description:
      'Roasted peppers, zucchini, red onion, olives, cherry tomatoes, pesto.',
    price: 13.5,
    emoji: '🥦',
    tags: ['veggie'],
  },
]
