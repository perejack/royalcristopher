export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  features: string[];
  specifications: {
    material: string;
    thickness: string;
    width: string;
    length: string;
    coverage: string;
    warranty: string;
  };
  isOnSale: boolean;
  isLimitedOffer: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 'box-profile',
    name: 'BOX PROFILE',
    price: 470,
    image: 'box-profile.jpg',
    description: 'High-quality box profile roofing sheets perfect for residential and commercial buildings. Offers excellent durability and weather resistance.',
    features: [
      'Superior strength and durability',
      'Weather resistant coating',
      'Easy installation',
      'Modern aesthetic appeal',
      'Long-lasting performance'
    ],
    specifications: {
      material: 'Galvanized Steel',
      thickness: '0.5mm',
      width: '1000mm',
      length: 'Custom lengths available',
      coverage: '0.95m per sheet',
      warranty: '15 years'
    },
    isOnSale: false,
    isLimitedOffer: false
  },
  {
    id: 'versatile',
    name: 'VERSATILE',
    price: 555,
    image: 'versatile.jpg',
    description: 'Premium versatile roofing solution that combines style with functionality. Perfect for modern architectural designs.',
    features: [
      'Versatile design options',
      'Premium coating system',
      'Enhanced corrosion resistance',
      'Multiple color options',
      'Professional finish'
    ],
    specifications: {
      material: 'Aluzinc Steel',
      thickness: '0.47mm',
      width: '1000mm',
      length: 'Custom lengths available',
      coverage: '0.95m per sheet',
      warranty: '20 years'
    },
    isOnSale: true,
    isLimitedOffer: true,
    badge: 'VERSATILE'
  },
  {
    id: 'romantile',
    name: 'ROMANTILE',
    price: 550,
    image: 'romantile.jpg',
    description: 'Elegant Roman tile design roofing that brings classical beauty to modern construction. Premium quality with superior aesthetics.',
    features: [
      'Classic Roman tile design',
      'Enhanced aesthetic appeal',
      'Superior water drainage',
      'Durable construction',
      'Premium color retention'
    ],
    specifications: {
      material: 'Color Steel',
      thickness: '0.5mm',
      width: '1140mm',
      length: 'Custom lengths available',
      coverage: '1.08m per sheet',
      warranty: '15 years'
    },
    isOnSale: true,
    isLimitedOffer: true,
    badge: 'ROMANTILE'
  },
  {
    id: 'corrugated-iron-sheet',
    name: 'CORRUGATED IRON SHEET',
    price: 390,
    image: 'corrugated-iron-sheet.jpg',
    description: 'Classic corrugated iron sheets offering reliable protection and excellent value for money. Perfect for various construction needs.',
    features: [
      'Traditional corrugated design',
      'Cost-effective solution',
      'Reliable weather protection',
      'Easy installation',
      'Proven durability'
    ],
    specifications: {
      material: 'Galvanized Iron',
      thickness: '0.5mm',
      width: '1000mm',
      length: 'Custom lengths available',
      coverage: '0.95m per sheet',
      warranty: '10 years'
    },
    isOnSale: false,
    isLimitedOffer: true
  },
  {
    id: 'royal-alu-zinc',
    name: 'ROYAL ALU-ZINC MABATI',
    price: 390,
    image: 'royal-alu-zinc.jpg',
    description: 'Advanced alu-zinc coating technology provides superior corrosion resistance and longevity for your roofing needs.',
    features: [
      'Alu-zinc coating technology',
      'Superior corrosion resistance',
      'Extended lifespan',
      'Heat reflection properties',
      'Premium quality assurance'
    ],
    specifications: {
      material: 'Aluzinc Steel',
      thickness: '0.47mm',
      width: '1000mm',
      length: 'Custom lengths available',
      coverage: '0.95m per sheet',
      warranty: '25 years'
    },
    isOnSale: false,
    isLimitedOffer: true
  },
  {
    id: 'royal-tile',
    name: 'ROYAL TILE',
    price: 620,
    image: 'royal-tile.jpg',
    description: 'Premium royal tile design offering the perfect combination of traditional aesthetics and modern performance.',
    features: [
      'Royal tile premium design',
      'Enhanced durability',
      'Superior finish quality',
      'Weather resistant coating',
      'Professional installation'
    ],
    specifications: {
      material: 'Premium Color Steel',
      thickness: '0.5mm',
      width: '1140mm',
      length: 'Custom lengths available',
      coverage: '1.08m per sheet',
      warranty: '20 years'
    },
    isOnSale: true,
    isLimitedOffer: true,
    badge: 'ROYAL TILE'
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};