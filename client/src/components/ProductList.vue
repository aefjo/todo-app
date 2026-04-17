<script setup lang="ts">
import { ref, onMounted } from "vue"
import axios from "axios"
import ProductCard from "./ProductCard.vue"

const products = ref<any[]>([])
const loading = ref(false)

// GET DATA
const fetchProducts = async () => {
  try {
    loading.value = true
    const res = await axios.get("http://localhost:3000/api/products")
    products.value = res.data
  } finally {
    loading.value = false
  }
}

// DELETE
const handleDelete = async (id: number) => {
  await axios.delete(`http://localhost:3000/api/products/${id}`)
  fetchProducts()
}

onMounted(fetchProducts)

defineEmits(["detail", "edit"])
</script>

<template>
  <div>
    <div class="mb-6">
      <h2 class="text-2xl font-bold">Product List</h2>
    </div>

    <div v-if="loading">Loading...</div>

    <div v-else class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @detail="$emit('detail', $event)"
        @edit="$emit('edit', $event)"
        @delete="handleDelete"
      />

    </div>
  </div>
</template>