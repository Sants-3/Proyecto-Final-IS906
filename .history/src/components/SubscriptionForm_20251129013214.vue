<template>
  <form @submit.prevent="handleSubmit" class="mb-4 p-4 border rounded">
    <input v-model="form.name" placeholder="Nombre" required class="border p-1 mr-2" />
    <input v-model.number="form.price" type="number" placeholder="Precio" required class="border p-1 mr-2" />
    <select v-model="form.currency" class="border p-1 mr-2">
      <option value="HNL">HNL</option>
      <option value="USD">USD</option>
    </select>
    <select v-model="form.frequency" class="border p-1 mr-2">
      <option value="monthly">Mensual</option>
      <option value="yearly">Anual</option>
    </select>
    <button type="submit" class="bg-blue-500 text-white px-2 rounded">Guardar</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useSubscriptions } from "../composables/useSubscriptions";
import type { Subscription } from "../types/Subscription";
import { v4 as uuidv4 } from "uuid";

const { saveSubscription } = useSubscriptions();

const form = ref<Subscription>({
  id: "",
  name: "",
  price: 0,
  currency: "HNL",
  frequency: "monthly",
});

const handleSubmit = async () => {
  if (!form.value.id) form.value.id = uuidv4();
  await saveSubscription({ ...form.value });
  form.value = { id: "", name: "", price: 0, currency: "HNL", frequency: "monthly" };
  // Emitimos evento para que el padre pueda refrescar la lista
  emit("saved");
};

defineEmits<{
  (e: "saved"): void;
}>();
</script>
