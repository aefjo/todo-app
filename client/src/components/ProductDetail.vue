<script setup lang="ts">
defineProps<{ product: any }>()
defineEmits(["close"])
</script>

<template>
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center">
    
    <div class="bg-gray-900 p-6 rounded-xl w-full max-w-md">
      
      <h2 class="mb-4 font-semibold">Product Detail</h2>

      <p><b>Name:</b> {{ product.name }}</p>
      <p><b>Price:</b> Rp {{ product.price.toLocaleString("id-ID") }}</p>
      <p><b>Description:</b> {{ product.description }}</p>

      <div class="mt-4 text-right">
        <button @click="$emit('close')" class="border px-3 py-1 rounded">
          Close
        </button>
      </div>

    </div>
  </div>
</template>