import { Product } from '../models/product.model';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    title: 'Pack Creator Starter',
    description: 'Producto placeholder para validar catálogo y presentación.',
    price: 29,
    tag: 'Nuevo',
  },
  {
    id: 2,
    title: 'Merch Limited Drop',
    description: 'Card de ejemplo preparada para enlazar con inventario real.',
    price: 39,
    tag: 'Top ventas',
  },
  {
    id: 3,
    title: 'Accesorio Signature',
    description: 'Contenido fake para diseñar layout sin depender del backend.',
    price: 19,
    tag: 'Destacado',
  },
  {
    id: 4,
    title: 'Combo Community',
    description: 'Producto simulado para futuras promociones y bundles.',
    price: 49,
  },
  {
    id: 5,
    title: 'Edición Seasonal',
    description: 'Placeholder listo para conectar con CMS o panel admin.',
    price: 35,
  },
  {
    id: 6,
    title: 'Producto Exclusivo',
    description: 'Estructura lista para precio, stock, checkout y variantes.',
    price: 59,
    tag: 'Próximamente',
  },
];
