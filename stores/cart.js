import { defineStore } from 'pinia';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    isCartOpen: false
  }),
  
  actions: {
    addItem(product) {
      const existingItem = this.items.find(item => 
        item.id === product.id && 
        (product.variant ? item.variant === product.variant : true)
      );
      
      if (existingItem) {
        existingItem.quantity += product.quantity || 1;
      } else {
        this.items.push({
          ...product,
          quantity: product.quantity || 1
        });
      }
      
      // Open the cart when adding an item
      this.isCartOpen = true;
    },
    
    removeItem(id) {
      const index = this.items.findIndex(item => item.id === id);
      if (index !== -1) {
        this.items.splice(index, 1);
      }
    },
    
    updateQuantity(id, change) {
      const item = this.items.find(item => item.id === id);
      if (item) {
        const newQuantity = item.quantity + change;
        if (newQuantity > 0) {
          item.quantity = newQuantity;
        }
      }
    },
    
    clearCart() {
      this.items = [];
    },
    
    toggleCart(value) {
      this.isCartOpen = value !== undefined ? value : !this.isCartOpen;
    }
  },
  
  persist: true
});