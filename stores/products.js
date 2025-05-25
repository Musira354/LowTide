import { defineStore } from 'pinia';

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [
      {
        id: 1,
        name: 'Classic Bifold Wallet',
        price: 95.00,
        images: [
          'https://images.pexels.com/photos/4452526/pexels-photo-4452526.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
          'https://images.pexels.com/photos/4452521/pexels-photo-4452521.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
        ],
        description: 'Our Classic Bifold Wallet is handcrafted from premium full-grain leather that will develop a beautiful patina over time. Features 6 card slots, 2 hidden pockets, and a bill compartment.',
        variants: ['Natural', 'Dark Brown', 'Black'],
        collection: 'wallets',
        isNewArrival: true
      },
      {
        id: 2,
        name: 'Card Holder',
        price: 45.00,
        images: [
          'https://images.pexels.com/photos/4452520/pexels-photo-4452520.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
          'https://images.pexels.com/photos/4452519/pexels-photo-4452519.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
        ],
        description: 'A slim and minimal card holder designed to carry your essential cards. Made from vegetable-tanned leather and hand-stitched with waxed thread.',
        variants: ['Natural', 'Dark Brown', 'Black'],
        collection: 'wallets',
        isNewArrival: false
      },
      {
        id: 3,
        name: 'Tote Bag',
        price: 245.00,
        images: [
          'https://images.pexels.com/photos/4452502/pexels-photo-4452502.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
          'https://images.pexels.com/photos/4452503/pexels-photo-4452503.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
        ],
        description: 'Our signature tote bag is both functional and stylish. Made from full-grain leather with sturdy handles and an interior pocket. Perfect for everyday use.',
        variants: ['Natural', 'Dark Brown'],
        collection: 'bags',
        isNewArrival: true
      },
      {
        id: 4,
        name: 'Leather Belt',
        price: 85.00,
        images: [
          'https://images.pexels.com/photos/5625111/pexels-photo-5625111.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
          'https://images.pexels.com/photos/5625099/pexels-photo-5625099.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
        ],
        description: 'A timeless leather belt made from full-grain leather with a solid brass buckle. Will age beautifully with use.',
        variants: ['Natural', 'Dark Brown', 'Black'],
        collection: 'accessories',
        isNewArrival: false
      },
      {
        id: 5,
        name: 'Passport Holder',
        price: 65.00,
        images: [
          'https://images.pexels.com/photos/4452516/pexels-photo-4452516.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
          'https://images.pexels.com/photos/4452513/pexels-photo-4452513.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
        ],
        description: 'Keep your passport protected in style with our handcrafted leather passport holder. Features slots for cards and boarding passes.',
        variants: ['Natural', 'Dark Brown', 'Black'],
        collection: 'accessories',
        isNewArrival: true
      },
      {
        id: 6,
        name: 'Messenger Bag',
        price: 275.00,
        images: [
          'https://images.pexels.com/photos/4452497/pexels-photo-4452497.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
          'https://images.pexels.com/photos/4452508/pexels-photo-4452508.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
        ],
        description: 'Our leather messenger bag combines style and functionality. Features a padded laptop compartment, multiple pockets, and an adjustable shoulder strap.',
        variants: ['Dark Brown', 'Black'],
        collection: 'bags',
        isNewArrival: false
      }
    ],
    collections: [
      { id: 'all', name: 'All Products' },
      { id: 'new-arrivals', name: 'New Arrivals' },
      { id: 'wallets', name: 'Wallets' },
      { id: 'bags', name: 'Bags' },
      { id: 'accessories', name: 'Accessories' }
    ]
  }),
  
  getters: {
    getProductById: (state) => (id) => {
      return state.products.find(product => product.id === parseInt(id));
    },
    
    getProductsByCollection: (state) => (collectionId) => {
      if (collectionId === 'all') {
        return state.products;
      } else if (collectionId === 'new-arrivals') {
        return state.products.filter(product => product.isNewArrival);
      } else {
        return state.products.filter(product => product.collection === collectionId);
      }
    },
    
    getCollectionById: (state) => (id) => {
      return state.collections.find(collection => collection.id === id);
    }
  }
});