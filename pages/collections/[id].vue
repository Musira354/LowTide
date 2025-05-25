<template>
  <div class="py-12 bg-white">
    <div class="container-custom">
      <!-- Collection header -->
      <div class="text-center mb-12">
        <h1 class="text-3xl font-medium uppercase tracking-wider mb-4">
          {{ collection ? collection.name : 'Collection' }}
        </h1>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Explore our handcrafted leather goods made with care and attention to detail.
        </p>
      </div>
      
      <!-- Products grid -->
      <div v-if="products.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        <ProductCard 
          v-for="product in products" 
          :key="product.id" 
          :product="product" 
        />
      </div>
      
      <!-- Empty state -->
      <div v-else class="text-center py-12">
        <p class="text-gray-600">No products found in this collection.</p>
        <NuxtLink to="/collections/all" class="btn-secondary mt-4">
          View All Products
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
import { useProductStore } from '~/stores/products';

const route = useRoute();
const productStore = useProductStore();

// Get collection ID from route
const collectionId = route.params.id;

// Get collection and products
const collection = productStore.getCollectionById(collectionId);
const products = productStore.getProductsByCollection(collectionId);

// Update page title
useHead({
  title: collection ? `${collection.name} - Low Tide Leather` : 'Collection - Low Tide Leather'
});
</script>