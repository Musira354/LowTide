<template>
  <Transition name="slide">
    <div v-if="isOpen" class="fixed inset-0 z-50 overflow-hidden">
      <!-- Backdrop -->
      <div class="absolute inset-0 bg-black bg-opacity-50" @click="closeCart"></div>
      
      <!-- Cart panel -->
      <div class="absolute inset-y-0 right-0 max-w-full flex">
        <div class="relative w-screen max-w-md">
          <div class="h-full flex flex-col bg-lowtide-offwhite shadow-xl overflow-y-auto">
            <!-- Header -->
            <div class="px-4 py-6 bg-white border-b border-gray-200 sm:px-6">
              <div class="flex items-center justify-between">
                <h2 class="text-lg font-medium text-lowtide-black">Your Cart</h2>
                <button 
                  @click="closeCart" 
                  class="text-gray-400 hover:text-gray-500 focus:outline-none"
                  aria-label="Close cart"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <!-- Cart items -->
            <div class="flex-1 py-6 px-4 sm:px-6 overflow-auto">
              <div v-if="cartItems.length === 0" class="text-center py-16">
                <p class="text-lowtide-black text-lg">Your cart is empty</p>
                <button 
                  @click="continueShopping" 
                  class="mt-4 btn-secondary"
                >
                  Continue Shopping
                </button>
              </div>
              
              <ul v-else class="divide-y divide-gray-200">
                <li 
                  v-for="item in cartItems" 
                  :key="item.id" 
                  class="py-6 flex"
                >
                  <!-- Item image -->
                  <div class="flex-shrink-0 w-24 h-24 overflow-hidden">
                    <img 
                      :src="item.image" 
                      :alt="item.name" 
                      class="w-full h-full object-center object-cover"
                    >
                  </div>
                  
                  <!-- Item details -->
                  <div class="ml-4 flex-1 flex flex-col">
                    <div>
                      <div class="flex justify-between">
                        <h3 class="text-sm font-medium text-lowtide-black">
                          {{ item.name }}
                        </h3>
                        <p class="ml-4 text-sm font-medium text-lowtide-black">
                          ${{ item.price.toFixed(2) }}
                        </p>
                      </div>
                      <p v-if="item.variant" class="mt-1 text-sm text-gray-500">
                        {{ item.variant }}
                      </p>
                    </div>
                    
                    <div class="flex-1 flex items-end justify-between">
                      <div class="flex items-center">
                        <button 
                          @click="decrementQuantity(item.id)" 
                          class="text-gray-500 hover:text-gray-700 focus:outline-none"
                          :disabled="item.quantity <= 1"
                          :class="{ 'opacity-50 cursor-not-allowed': item.quantity <= 1 }"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fill-rule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clip-rule="evenodd" />
                          </svg>
                        </button>
                        <span class="mx-2 text-gray-700">{{ item.quantity }}</span>
                        <button 
                          @click="incrementQuantity(item.id)" 
                          class="text-gray-500 hover:text-gray-700 focus:outline-none"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
                          </svg>
                        </button>
                      </div>
                      
                      <button 
                        @click="removeItem(item.id)" 
                        class="text-gray-500 hover:text-lowtide-brown focus:outline-none"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
            
            <!-- Footer with totals and checkout button -->
            <div v-if="cartItems.length > 0" class="border-t border-gray-200 py-6 px-4 sm:px-6">
              <div class="flex justify-between text-base font-medium text-lowtide-black mb-2">
                <p>Subtotal</p>
                <p>${{ subtotal.toFixed(2) }}</p>
              </div>
              <p class="text-sm text-gray-500 mb-6">
                Shipping and taxes calculated at checkout.
              </p>
              <button 
                @click="checkout" 
                class="w-full btn-primary"
              >
                Checkout
              </button>
              <div class="mt-6 flex justify-center text-sm text-gray-500">
                <p>
                  or
                  <button 
                    @click="continueShopping" 
                    class="text-lowtide-brown hover:text-lowtide-darkbrown font-medium ml-1"
                  >
                    Continue Shopping
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed } from 'vue';
import { useCartStore } from '~/stores/cart';

const cartStore = useCartStore();

const isOpen = computed(() => cartStore.isCartOpen);
const cartItems = computed(() => cartStore.items);
const subtotal = computed(() => {
  return cartStore.items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
});

function closeCart() {
  cartStore.toggleCart(false);
}

function continueShopping() {
  closeCart();
}

function incrementQuantity(id) {
  cartStore.updateQuantity(id, 1);
}

function decrementQuantity(id) {
  cartStore.updateQuantity(id, -1);
}

function removeItem(id) {
  cartStore.removeItem(id);
}

function checkout() {
  // In a real app, we would redirect to checkout
  alert('Proceeding to checkout...');
}
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease-out;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>