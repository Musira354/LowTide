<template>
  <div class="py-12 bg-white">
    <div class="container-custom" v-if="product">
      <!-- Breadcrumbs -->
      <nav class="mb-8">
        <ol class="flex text-sm">
          <li>
            <NuxtLink to="/" class="text-gray-500 hover:text-lowtide-brown">Home</NuxtLink>
          </li>
          <li class="mx-2 text-gray-500">/</li>
          <li>
            <NuxtLink 
              :to="`/collections/${product.collection}`" 
              class="text-gray-500 hover:text-lowtide-brown"
            >
              {{ product.collection.charAt(0).toUpperCase() + product.collection.slice(1) }}
            </NuxtLink>
          </li>
          <li class="mx-2 text-gray-500">/</li>
          <li class="text-lowtide-black">{{ product.name }}</li>
        </ol>
      </nav>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Product images -->
        <ProductGallery :product="product" />
        
        <!-- Product details -->
        <div>
          <h1 class="text-2xl font-medium text-lowtide-black mb-2">
            {{ product.name }}
          </h1>
          <p class="text-xl text-lowtide-black mb-6">${{ product.price.toFixed(2) }}</p>
          
          <!-- Variant selection -->
          <div v-if="product.variants && product.variants.length > 0" class="mb-6">
            <h3 class="text-sm font-medium text-lowtide-black mb-3">Color</h3>
            <div class="flex space-x-2">
              <button 
                v-for="variant in product.variants" 
                :key="variant"
                @click="selectedVariant = variant"
                class="px-4 py-2 border text-sm"
                :class="selectedVariant === variant ? 'border-lowtide-black bg-lowtide-black text-white' : 'border-gray-300 text-gray-700 hover:bg-gray-50'"
              >
                {{ variant }}
              </button>
            </div>
          </div>
          
          <!-- Quantity -->
          <div class="mb-6">
            <h3 class="text-sm font-medium text-lowtide-black mb-3">Quantity</h3>
            <div class="flex items-center border border-gray-300 w-32">
              <button 
                @click="decrementQuantity" 
                class="px-3 py-1 text-gray-600 hover:text-lowtide-black focus:outline-none"
                :disabled="quantity <= 1"
                :class="{ 'opacity-50 cursor-not-allowed': quantity <= 1 }"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clip-rule="evenodd" />
                </svg>
              </button>
              <input 
                type="number" 
                v-model="quantity" 
                min="1" 
                class="w-full text-center border-x border-gray-300 py-1 focus:outline-none"
              />
              <button 
                @click="incrementQuantity" 
                class="px-3 py-1 text-gray-600 hover:text-lowtide-black focus:outline-none"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
          
          <!-- Add to cart button -->
          <button 
            @click="addToCart" 
            class="w-full btn-primary mb-8"
          >
            Add to Cart
          </button>
          
          <!-- Product description -->
          <div class="border-t border-gray-200 pt-6">
            <h3 class="text-sm font-medium text-lowtide-black mb-4">Description</h3>
            <div class="prose prose-sm text-gray-700">
              <p>{{ product.description }}</p>
            </div>
          </div>
          
          <!-- Shipping information -->
          <div class="border-t border-gray-200 pt-6 mt-6">
            <h3 class="text-sm font-medium text-lowtide-black mb-4">Shipping & Returns</h3>
            <div class="prose prose-sm text-gray-700">
              <p>Free shipping on all orders over $100. Items ship within 1-3 business days.</p>
              <p class="mt-2">We accept returns within 30 days of delivery. Please see our <NuxtLink to="/pages/shipping-returns" class="text-lowtide-brown underline">returns policy</NuxtLink> for more details.</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Related products -->
      <div class="mt-24">
        <h2 class="text-xl font-medium uppercase tracking-wider text-center mb-12">
          You May Also Like
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          <ProductCard 
            v-for="relatedProduct in relatedProducts" 
            :key="relatedProduct.id" 
            :product="relatedProduct" 
          />
        </div>
      </div>
    </div>
    
    <!-- Product not found -->
    <div v-else class="text-center py-12">
      <h1 class="text-2xl font-medium mb-4">Product Not Found</h1>
      <p class="text-gray-600 mb-8">The product you are looking for could not be found.</p>
      <NuxtLink to="/collections/all" class="btn-secondary">
        Continue Shopping
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useProductStore } from '~/stores/products';
import { useCartStore } from '~/stores/cart';

const route = useRoute();
const productStore = useProductStore();
const cartStore = useCartStore();

// Get product ID from route
const productId = parseInt(route.params.id);

// Get product details
const product = productStore.getProductById(productId);

// State
const quantity = ref(1);
const selectedVariant = ref(product?.variants ? product.variants[0] : null);

// Related products (same collection, excluding current product)
const relatedProducts = computed(() => {
  if (!product) return [];
  
  return productStore.getProductsByCollection(product.collection)
    .filter(p => p.id !== product.id)
    .slice(0, 4);
});

// Functions
function incrementQuantity() {
  quantity.value++;
}

function decrementQuantity() {
  if (quantity.value > 1) {
    quantity.value--;
  }
}

function addToCart() {
  if (!product) return;
  
  cartStore.addItem({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.images[0],
    variant: selectedVariant.value,
    quantity: quantity.value
  });
}

// Update page title
useHead({
  title: product ? `${product.name} - Low Tide Leather` : 'Product - Low Tide Leather'
});
</script>