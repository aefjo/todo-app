<script setup lang="ts">
import { ref, watch } from "vue"
import axios from "axios"

const props = defineProps<{
  product?: any
  isEdit?: boolean
}>()

const emit = defineEmits(["close", "success"])

const name = ref("")
const price = ref<number | null>(null)
const description = ref("")
const loading = ref(false)

// 🔥 FIX: reset atau isi form tergantung mode
watch(
  () => [props.product, props.isEdit],
  ([product, isEdit]) => {
    if (isEdit && product) {
      // EDIT MODE
      name.value = product.name
      price.value = product.price
      description.value = product.description
    } else {
      // CREATE MODE (RESET)
      name.value = ""
      price.value = null
      description.value = ""
    }
  },
  { immediate: true }
)

// SUBMIT
const submit = async () => {
  try {
    loading.value = true

    if (!name.value || !price.value) {
      alert("Name & price required")
      return
    }

    if (props.isEdit && props.product) {
      // UPDATE
      await axios.put(
        `http://localhost:3000/api/products/${props.product.id}`,
        {
          name: name.value,
          price: price.value,
          description: description.value,
        }
      )
    } else {
      // CREATE
      await axios.post("http://localhost:3000/api/products", {
        name: name.value,
        price: price.value,
        description: description.value,
      })
    }

    emit("success")
    emit("close")
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center">
    
    <div class="bg-gray-900 w-full max-w-md p-6 rounded-xl">
      
      <h2 class="mb-4 font-semibold">
        {{ isEdit ? "Edit Product" : "Add Product" }}
      </h2>

      <div class="space-y-3">
        <input
          v-model="name"
          class="w-full p-2 bg-gray-800 rounded"
          placeholder="Name"
        />

        <input
          v-model="price"
          type="number"
          class="w-full p-2 bg-gray-800 rounded"
          placeholder="Price"
        />

        <textarea
          v-model="description"
          class="w-full p-2 bg-gray-800 rounded"
          placeholder="Description"
        ></textarea>
      </div>

      <div class="mt-4 flex justify-end gap-2">
        <button @click="$emit('close')" class="border px-3 py-1 rounded">
          Cancel
        </button>

        <button
          @click="submit"
          class="bg-white text-black px-3 py-1 rounded"
        >
          {{ loading ? "Saving..." : isEdit ? "Update" : "Save" }}
        </button>
      </div>

    </div>
  </div>
</template>