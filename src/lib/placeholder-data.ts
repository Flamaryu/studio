import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const images = new Map(PlaceHolderImages.map((img) => [img.id, img]));

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface Customization {
  id: string;
  name: string;
  type: 'radio' | 'checkbox';
  options: CustomizationOption[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: ImagePlaceholder;
  categoryId: string;
  customizations?: Customization[];
}

export interface Category {
  id: string;
  name: string;
}

export const categories: Category[] = [
  { id: 'pizzas', name: 'Pizzas' },
  { id: 'burgers', name: 'Burgers' },
  { id: 'sushi', name: 'Sushi' },
  { id: 'salads', name: 'Salads' },
  { id: 'pasta', name: 'Pasta' },
  { id: 'sandwiches', name: 'Sandwiches' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'drinks', name: 'Drinks' },
];

export const menuItems: MenuItem[] = [
  {
    id: 'pizza-margherita',
    name: 'Margherita Pizza',
    description: 'Classic delight with 100% real mozzarella cheese.',
    price: 12.99,
    image: images.get('pizza-1')!,
    categoryId: 'pizzas',
    customizations: [
      {
        id: 'size',
        name: 'Size',
        type: 'radio',
        options: [
          { id: 'small', name: 'Small (10")', price: 0 },
          { id: 'medium', name: 'Medium (12")', price: 3 },
          { id: 'large', name: 'Large (14")', price: 6 },
        ],
      },
      {
        id: 'crust',
        name: 'Crust',
        type: 'radio',
        options: [
          { id: 'classic', name: 'Classic', price: 0 },
          { id: 'thin', name: 'Thin Crust', price: 1 },
          { id: 'cheese-stuffed', name: 'Cheese Stuffed', price: 2.5 },
        ],
      },
      {
        id: 'toppings',
        name: 'Extra Toppings',
        type: 'checkbox',
        options: [
          { id: 'extra-cheese', name: 'Extra Cheese', price: 1.5 },
          { id: 'mushrooms', name: 'Mushrooms', price: 1 },
          { id: 'olives', name: 'Olives', price: 1 },
        ],
      },
    ],
  },
  {
    id: 'pizza-pepperoni',
    name: 'Pepperoni Pizza',
    description: 'A meat lover\'s favorite with spicy pepperoni.',
    price: 14.99,
    image: images.get('pizza-2')!,
    categoryId: 'pizzas',
  },
  {
    id: 'burger-classic',
    name: 'Classic Burger',
    description: 'A juicy beef patty with fresh lettuce, tomato, and our special sauce.',
    price: 9.99,
    image: images.get('burger-1')!,
    categoryId: 'burgers',
    customizations: [
      {
        id: 'addons',
        name: 'Add-ons',
        type: 'checkbox',
        options: [
          { id: 'add-bacon', name: 'Add Bacon', price: 2 },
          { id: 'add-cheese', name: 'Add Cheese', price: 1 },
          { id: 'add-avocado', name: 'Add Avocado', price: 1.5 },
        ],
      },
    ],
  },
  {
    id: 'burger-chicken',
    name: 'Crispy Chicken Burger',
    description: 'Golden-fried chicken breast with mayo and pickles.',
    price: 10.99,
    image: images.get('burger-2')!,
    categoryId: 'burgers',
  },
  {
    id: 'sushi-salmon',
    name: 'Salmon Nigiri Set',
    description: '4 pieces of fresh salmon nigiri.',
    price: 11.50,
    image: images.get('sushi-1')!,
    categoryId: 'sushi',
  },
  {
    id: 'salad-greek',
    name: 'Greek Salad',
    description: 'Tomatoes, cucumbers, olives, and feta cheese.',
    price: 8.50,
    image: images.get('salad-1')!,
    categoryId: 'salads',
  },
  {
    id: 'pasta-carbonara',
    name: 'Pasta Carbonara',
    description: 'Creamy sauce with bacon and parmesan cheese.',
    price: 13.50,
    image: images.get('pasta-1')!,
    categoryId: 'pasta',
  },
  {
    id: 'dessert-lava-cake',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a gooey center.',
    price: 6.99,
    image: images.get('dessert-1')!,
    categoryId: 'desserts',
  },
  {
    id: 'drink-iced-tea',
    name: 'Iced Lemon Tea',
    description: 'Refreshing and cool, perfect for any meal.',
    price: 2.99,
    image: images.get('drink-1')!,
    categoryId: 'drinks',
  },
  {
    id: 'sandwich-club',
    name: 'Club Sandwich',
    description: 'Triple-decker with turkey, bacon, lettuce, and tomato.',
    price: 11.99,
    image: images.get('sandwich-1')!,
    categoryId: 'sandwiches',
  },
];
