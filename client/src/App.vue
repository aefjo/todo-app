<script setup lang="ts">
import { ref } from "vue"
import ProductList from "./components/ProductList.vue"
import ProductForm from "./components/ProductForm.vue"
import ProductDetail from "./components/ProductDetail.vue"

const showForm = ref(false)
const showDetail = ref(false)
const isEdit = ref(false)

const selectedProduct = ref<any>(null)

// 🔥 trigger reload list
const refreshKey = ref(0)
const handleSuccess = () => {
  refreshKey.value++
}

// DETAIL
const handleDetail = (product: any) => {
  selectedProduct.value = product
  showDetail.value = true
}

// EDIT
const handleEdit = (product: any) => {
  selectedProduct.value = product
  showForm.value = true
  isEdit.value = true
}
</script>

<template>
  <div class="min-h-screen bg-gray-950 text-gray-100">
    
    <!-- Header -->
    <header class="bg-gray-900 border-b border-gray-800">
      <div class="max-w-6xl mx-auto flex justify-between items-center p-4">
        
        <h1 class="text-lg font-semibold">Product Management</h1>

        <button
          @click="showForm = true; isEdit = false"
          class="px-4 py-2 text-sm bg-white text-black rounded-md"
        >
          + Add Product
        </button>

      </div>
    </header>

    <!-- LIST -->
    <main class="max-w-6xl mx-auto p-6">
      <ProductList
        :key="refreshKey"
        @detail="handleDetail"
        @edit="handleEdit"
      />
    </main>

    <!-- FORM -->
    <ProductForm
      v-if="showForm"
      :product="selectedProduct"
      :isEdit="isEdit"
      @close="showForm = false"
      @success="handleSuccess"
    />

    <!-- DETAIL -->
    <ProductDetail
      v-if="showDetail"
      :product="selectedProduct"
      @close="showDetail = false"
    />

  </div>
</template>