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
      <option value="annual">Anual</option>
    </select>
    <input v-model="form.billingDate" type="date" class="border p-1 mr-2" required />
    <button type="submit" class="bg-blue-500 text-white px-2 rounded">Guardar</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useSubscriptions } from "../composables/useSubscriptions";
import type { Subscription } from "../types/Subscription";
import { v4 as uuidv4 } from "uuid";

// Definimos emit correctamente
const emit = defineEmits<{
  (e: "saved"): void;
}>();

const { saveSubscription } = useSubscriptions();

// Inicializamos con valores por defecto para evitar undefined
const form = ref<Subscription>({
  id: "",
  name: "",
  price: 0,
  currency: "HNL",
  frequency: "monthly",
  billingDate: new Date().toISOString().split("T")[0],
} as Subscription);

const handleSubmit = async () => {
  if (!form.value.id) form.value.id = uuidv4();
  await saveSubscription({ ...form.value });
  
  // Reiniciamos el formulario
  form.value = {
    id: "",
    name: "",
    price: 0,
    currency: "HNL",
    frequency: "monthly",
    billingDate: new Date().toISOString().split("T")[0],
  } as Subscription;

  emit("saved"); // Emitimos evento al padre
};
</script>
