export type Product = {
  id: string
  name: string
  tagline: string
  price: number
  image: string
  category: string
}

export const products: Product[] = [
  {
    id: 'runner-01',
    name: 'Asics',
    tagline: 'Amorti léger, mesh respirant.',
    price: 25000,
    image: '/images/runner-01.jpg',
    category: 'Running',
  },
  {
    id: 'court-02',
    name: 'NUmeris',
    tagline: 'Cuir blanc, semelle gomme.',
    price: 30000,
    image: '/images/court-02.jpg',
    category: 'Lifestyle',
  },
  {
    id: 'trail-03',
    name: 'Trail 03',
    tagline: 'Accroche forte, tige renforcée.',
    price: 58000,
    image: '/images/trail-03.jpg',
    category: 'Trail',
  },
  {
    id: 'street-04',
    name: 'Dunk Low',
    tagline: 'Toile noire, semelle plate.',
    price: 42000,
    image: '/images/street-04.jpg',
    category: 'Lifestyle',
  },
]