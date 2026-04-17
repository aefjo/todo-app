<script setup lang="ts">
defineProps<{ product: any }>()
defineEmits(["detail", "edit", "delete"])
</script>

<template>
  <div class="bg-gray-900 border border-gray-700 rounded-xl p-5">
    
    <h3 class="text-lg font-semibold">
      {{ product.name }}
    </h3>

    <p class="text-sm text-gray-400">
      {{ product.description }}
    </p>

    <p class="mt-2 font-bold">
      Rp {{ product.price.toLocaleString("id-ID") }}
    </p>

    <div class="mt-4 flex gap-2">
      
      <button
        @click="$emit('detail', product)"
        class="flex-1 text-xs border rounded px-2 py-1"
      >
        Detail
      </button>

      <button
        @click="$emit('edit', product)"
        class="flex-1 text-xs border text-yellow-400 rounded px-2 py-1"
      >
        Edit
      </button>

      <button
        @click="$emit('delete', product.id)"
        class="flex-1 text-xs border text-red-400 rounded px-2 py-1"
      >
        Delete
      </button>

    </div>

  </div>
</template>