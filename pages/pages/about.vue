<template>
  <div class="bg-white">
    <!-- Hero section -->
    <div class="relative h-96">
      <img 
        src="https://images.pexels.com/photos/4049829/pexels-photo-4049829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
        alt="About Low Tide Leather"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-black bg-opacity-40"></div>
      <div class="absolute inset-0 flex items-center justify-center">
        <h1 class="text-4xl font-medium uppercase tracking-wider text-white">
          Our Story
        </h1>
      </div>
    </div>
    
    <!-- Our story section -->
    <section class="py-16">
      <div class="container-custom">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-2xl font-medium uppercase tracking-wider mb-8 text-center">
            About Low Tide Leather
          </h2>
          
          <div class="prose prose-lg mx-auto">
            <p>
              Low Tide Leather was founded in 2015 with a simple mission: to create timeless, functional leather goods that improve with age and tell a story. What began as a hobby in a small apartment has grown into a workshop dedicated to craftsmanship and quality.
            </p>
            
            <p>
              We believe in slow fashion and creating products that will last for generations. Each piece is carefully handcrafted in our workshop using traditional techniques and the finest materials sourced from responsible tanneries.
            </p>
            
            <p>
              Our designs balance form and function, creating pieces that are both beautiful and practical for everyday use. We focus on the details, from the selection of the leather to the hand-stitching and edge finishing.
            </p>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Craftsman section -->
    <section class="py-16 bg-lowtide-tan/20">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.pexels.com/photos/4049621/pexels-photo-4049621.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Craftsman working on leather"
              class="w-full h-auto"
            />
          </div>
          <div>
            <h2 class="text-2xl font-medium uppercase tracking-wider mb-6">Our Craft</h2>
            <p class="mb-4 text-gray-700">
              Every item begins with the careful selection of premium full-grain leather. We source our materials from tanneries that prioritize sustainable and ethical practices.
            </p>
            <p class="mb-4 text-gray-700">
              Each piece is cut by hand and assembled using traditional saddle-stitching techniques. This method creates a stronger and more durable seam than machine stitching.
            </p>
            <p class="text-gray-700">
              The edges are meticulously burnished and finished by hand, and hardware is selected for both its aesthetic appeal and longevity.
            </p>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Materials section -->
    <section class="py-16">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div class="order-2 md:order-1">
            <h2 class="text-2xl font-medium uppercase tracking-wider mb-6">Our Materials</h2>
            <p class="mb-4 text-gray-700">
              We primarily use vegetable-tanned leathers, which are tanned using natural materials like tree bark and leaves. This traditional process creates leather that develops a unique patina over time, becoming more beautiful with use.
            </p>
            <p class="mb-4 text-gray-700">
              All of our thread is waxed linen or polyester, chosen for its strength and resistance to the elements. Our hardware is solid brass or stainless steel, ensuring it will last as long as the leather itself.
            </p>
            <p class="text-gray-700">
              We believe in using every part of the material and minimize waste in our production process. Small scraps are repurposed into smaller goods or donated to local art programs.
            </p>
          </div>
          <div class="order-1 md:order-2">
            <img 
              src="https://images.pexels.com/photos/4452516/pexels-photo-4452516.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Leather materials"
              class="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
    
    <!-- Values section -->
    <section class="py-16 bg-lowtide-tan/20">
      <div class="container-custom">
        <h2 class="text-2xl font-medium uppercase tracking-wider mb-12 text-center">
          Our Values
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center p-6">
            <div class="mb-4 flex justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-lowtide-brown" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </div>
            <h3 class="text-lg font-medium mb-2">Sustainability</h3>
            <p class="text-gray-700">
              We believe in responsible production and sourcing materials with minimal environmental impact.
            </p>
          </div>
          
          <div class="text-center p-6">
            <div class="mb-4 flex justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-lowtide-brown" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
              </svg>
            </div>
            <h3 class="text-lg font-medium mb-2">Craftsmanship</h3>
            <p class="text-gray-700">
              We honor traditional techniques and believe in creating products that can be repaired rather than replaced.
            </p>
          </div>
          
          <div class="text-center p-6">
            <div class="mb-4 flex justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-lowtide-brown" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 class="text-lg font-medium mb-2">Community</h3>
            <p class="text-gray-700">
              We value our customers and the community of makers who inspire us every day.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// Update page title
useHead({
  title: 'Our Story - Low Tide Leather'
});
</script>