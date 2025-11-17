<template>

<h1 class="text-6xl text-red-600 font-extrabold underline">
  TAILWIND WORKING TEST
</h1>
</template>

<script setup>
import { ref } from "vue";

const email = ref("");
const password = ref("");

const handleLogin = () => {
  console.log("Login payload:", {
    email: email.value,
    password: password.value,
  });

  // TODO: API call here
  // await axios.post('/api/login', {...})
};
</script>
