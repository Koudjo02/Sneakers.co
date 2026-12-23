export type Product = {
  id: string
  name: string
  tagline: string
  price: number
  image: string
  category: string
  brand: string
  description: string
  specs: { label: string; value: string }[]
  sizes: string[]
}

export const products: Product[] = [
  {
    id: 'runner-01',
    name: 'Runner 01',
    tagline: 'Amorti léger, mesh respirant.',
    price: 45000,
    image: '/images/runner-01.jpg',
    category: 'Running',
    brand: 'Nova',
    description:
      "Une chaussure de running pensée pour la route et les longues sorties. Mesh respirant, amorti léger et maintien du talon pour rester stable jusqu'au dernier kilomètre.",
    specs: [
      { label: 'Poids', value: '240 g' },
      { label: 'Amorti', value: 'Medium' },
      { label: 'Terrain', value: 'Route' },
      { label: 'Drop', value: '8 mm' },
    ],
    sizes: ['39', '40', '41', '42', '43', '44'],
  },
  {
    id: 'court-02',
    name: 'Court 02',
    tagline: 'Cuir blanc, semelle gomme.',
    price: 52000,
    image: '/images/court-02.jpg',
    category: 'Lifestyle',
    brand: 'Nova',
    description:
      "Un classique intemporel, cuir lisse, semelle gomme. Parfaite pour la ville et les sorties décontractées, elle se porte avec tout.",
    specs: [
      { label: 'Poids', value: '320 g' },
      { label: 'Matière', value: 'Cuir' },
      { label: 'Semelle', value: 'Gomme' },
      { label: 'Style', value: 'Ville' },
    ],
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
  },
  {
    id: 'trail-03',
    name: 'Trail 03',
    tagline: 'Accroche forte, tige renforcée.',
    price: 58000,
    image: '/images/trail-03.jpg',
    category: 'Trail',
    brand: 'Nova',
    description:
      "Conçue pour les sentiers et les terrains accidentés. Semelle crantée, tige renforcée et maintien maximal pour affronter les chemins difficiles.",
    specs: [
      { label: 'Poids', value: '300 g' },
      { label: 'Amorti', value: 'Medium' },
      { label: 'Terrain', value: 'Sentier' },
      { label: 'Drop', value: '6 mm' },
    ],
    sizes: ['40', '41', '42', '43', '44'],
  },
  {
    id: 'street-04',
    name: 'Street 04',
    tagline: 'Toile noire, semelle plate.',
    price: 42000,
    image: '/images/street-04.jpg',
    category: 'Lifestyle',
    brand: 'Nova',
    description:
      "Une sneaker urbaine à la silhouette basse, toile noire et semelle plate. Confort immédiat, parfaite pour les journées en ville.",
    specs: [
      { label: 'Poids', value: '280 g' },
      { label: 'Matière', value: 'Toile' },
      { label: 'Semelle', value: 'Plate' },
      { label: 'Style', value: 'Urbain' },
    ],
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
  },
]