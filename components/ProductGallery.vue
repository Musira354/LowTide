<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <!-- Main image -->
    <div class="overflow-hidden">
      <img 
        :src="mainImage" 
        :alt="product.name"
        class="w-full h-auto object-cover"
      />
    </div>
    
    <!-- Thumbnails -->
    <div class="grid grid-cols-2 gap-4">
      <div 
        v-for="(image, index) in product.images" 
        :key="index"
        class="cursor-pointer overflow-hidden"
        @click="setMainImage(image)"
      >
        <img 
          :src="image" 
          :alt="`${product.name} - view ${index + 1}`"
          class="w-full h-auto object-cover transition-opacity duration-300"
          :class="{ 'opacity-75': mainImage !== image }"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
});

const mainImage = ref(props.product.images[0]);

function setMainImage(image) {
  mainImage.value = image;
}

watch(() => props.product, (newProduct) => {
  mainImage.value = newProduct.images[0];
}, { deep: true });
</script>