<template>
  <div>
    <!-- Hero Section -->
    <HeroSection />
    
    <!-- Featured Collection -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <h2 class="text-2xl font-medium uppercase tracking-wider text-center mb-12">
          New Arrivals
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          <ProductCard 
            v-for="product in newArrivals" 
            :key="product.id" 
            :product="product" 
          />
        </div>
        
        <div class="text-center mt-12">
          <NuxtLink to="/collections/new-arrivals" class="btn-secondary">
            View All New Arrivals
          </NuxtLink>
        </div>
      </div>
    </section>
    
    <!-- Featured Categories -->
    <section class="py-16 bg-lowtide-tan/20">
      <div class="container-custom">
        <h2 class="text-2xl font-medium uppercase tracking-wider text-center mb-12">
          Shop by Category
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="category in categories" :key="category.id" class="relative group">
            <div class="aspect-h-1 aspect-w-1 w-full overflow-hidden">
              <img 
                :src="category.image" 
                :alt="category.name"
                class="h-64 w-full object-cover object-center group-hover:opacity-90 transition-opacity duration-300"
              />
              <div class="absolute inset-0 flex items-center justify-center">
                <NuxtLink 
                  :to="`/collections/${category.id}`" 
                  class="bg-lowtide-black bg-opacity-50 hover:bg-opacity-70 text-white px-6 py-3 uppercase tracking-wider text-sm transition-colors duration-300"
                >
                  {{ category.name }}
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- About/Story Section -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.pexels.com/photos/4049621/pexels-photo-4049621.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Craftsman working on leather"
              class="w-full h-auto"
            />
          </div>
          <div>
            <h2 class="text-2xl font-medium uppercase tracking-wider mb-6">Our Story</h2>
            <p class="mb-4 text-gray-700">
              Rove Atelier was founded with a simple mission: to create timeless, functional leather goods that improve with age and tell a story.
            </p>
            <p class="mb-6 text-gray-700">
              Each piece is carefully handcrafted in our workshop using traditional techniques and the finest materials. We believe in slow fashion and creating products that will last for generations.
            </p>
            <NuxtLink to="/pages/about" class="btn-secondary">
              Learn More
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Instagram Feed Section -->
    <section class="py-16 bg-lowtide-tan/20">
      <div class="container-custom">
        <h2 class="text-2xl font-medium uppercase tracking-wider text-center mb-4">
          Follow Our Journey
        </h2>
        <a
  href="https://www.instagram.com/roveatelierofficial/"
  target="_blank"
  rel="noopener noreferrer"
  class="block text-center mb-12 text-gray-700 hover:underline"
>
  @roveatelierofficial
</a>
        
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="(image, index) in instagramImages" :key="index" class="aspect-square overflow-hidden">
            <img 
              :src="image" 
              alt="Instagram post"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useProductStore } from '~/stores/products';

const productStore = useProductStore();

// Get new arrivals
const newArrivals = productStore.getProductsByCollection('new-arrivals');

// Categories for the shop by category section
const categories = [
  { 
    id: 'wallets', 
    name: 'Wallets', 
    image: 'https://images.pexels.com/photos/4452526/pexels-photo-4452526.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  { 
    id: 'bags', 
    name: 'Bags', 
    image: 'https://images.pexels.com/photos/4452508/pexels-photo-4452508.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  { 
    id: 'accessories', 
    name: 'Accessories', 
    image: 'https://images.pexels.com/photos/5625111/pexels-photo-5625111.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  }
];

// Mock Instagram images
const instagramImages = [
  'https://images.pexels.com/photos/4049621/pexels-photo-4049621.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/4049685/pexels-photo-4049685.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/4049768/pexels-photo-4049768.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/4049823/pexels-photo-4049823.jpeg?auto=compress&cs=tinysrgb&w=600'
];
</script>