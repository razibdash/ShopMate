<template>
  <div class="min-h-screen bg-gray-100">
    <Navbar />

    <div class="container mx-auto px-6 py-16">
      <h1 class="text-3xl font-bold mb-6 text-center">Contact Us</h1>
      <form class="max-w-lg mx-auto bg-white shadow-md rounded-lg p-8">
        <div class="mb-4">
          <label class="block text-gray-700 mb-2" for="name">Name</label>
          <input type="text" id="name" placeholder="Your Name" class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400" required>
        </div>
        <div class="mb-4">
          <label class="block text-gray-700 mb-2" for="email">Email</label>
          <input type="email" id="email" placeholder="Your Email" class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400" required>
        </div>
        <div class="mb-4">
          <label class="block text-gray-700 mb-2" for="message">Message</label>
          <textarea id="message" placeholder="Your Message" class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400" rows="5" required></textarea>
        </div>
        <button class="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">Send Message</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue';
</script>
