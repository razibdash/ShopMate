<template>
  <div class="min-h-screen bg-gray-100">
    <Navbar />

    <div class="container mx-auto px-6 py-16">
      <h1 class="text-3xl font-bold mb-8 text-center">Shop Our Products</h1>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <div v-for="product in products" :key="product.id" class="bg-white shadow-md rounded-lg p-4 flex flex-col">
          <img :src="product.image" :alt="product.name" class="h-48 w-full object-cover rounded-md mb-4">
          <h3 class="font-semibold text-lg mb-2">{{ product.name }}</h3>
          <p class="text-gray-700 mb-2">${{ product.price }}</p>
          <button class="mt-auto bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">Add to Cart</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue';
import { ref } from 'vue';

const products = ref([
  { id: 1, name: "Product 1", price: 49.99, image: "https://via.placeholder.com/300x200" },
  { id: 2, name: "Product 2", price: 29.99, image: "https://via.placeholder.com/300x200" },
  { id: 3, name: "Product 3", price: 19.99, image: "https://via.placeholder.com/300x200" },
  { id: 4, name: "Product 4", price: 99.99, image: "https://via.placeholder.com/300x200" },
]);
</script>
