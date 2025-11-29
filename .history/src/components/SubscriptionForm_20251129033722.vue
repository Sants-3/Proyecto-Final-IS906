<template>
  <form @submit.prevent="handleSubmit" class="p-4 bg-gray-100 rounded shadow space-y-4">
    <div>
      <label class="block font-semibold">Nombre</label>
      <input v-model="localForm.name" class="input" required />
    </div>

    <div>
      <label class="block font-semibold">Precio</label>
      <input v-model.number="localForm.price" type="number" class="input" required min="1" />
    </div>

    <div>
      <label class="block font-semibold">Moneda</label>
      <select v-model="localForm.currency" class="input">
        <option value="USD">USD</option>
        <option value="HNL">HNL</option>
      </select>
    </div>

    <div>
      <label class="block font-semibold">Frecuencia</label>
      <select v-model="localForm.frequency" class="input">
        <option value="monthly">Mensual</option>
        <option value="annual">Anual</option>
      </select>
    </div>

    <div>
      <label class="block font-semibold">Fecha de facturación</label>
      <input v-model="localForm.billingDate" type="date" class="input" required />
    </div>

    <button class="w-full py-2 bg-green-500 text-white rounded">
      {{ isEdit ? "Actualizar" : "Agregar" }}
    </button>
  </form>
</template>

<script setup lang="ts">
// En SubscriptionForm.vue

import { reactive, watch } from "vue";
import type { Subscription, Currency, Frequency } from "../types/Subscription";

// Cambiamos 'Subscription' a 'Partial<Subscription>'
const props = defineProps<{
  modelValue: Partial<Subscription>; 
}>();

const emit = defineEmits(["update:modelValue", "submit"]);

// Inicializamos localForm con valores predeterminados para asegurar que los campos no sean nulos en el UI
const localForm = reactive<Subscription>({
  id: props.modelValue.id || "",
  name: props.modelValue.name || "",
  price: props.modelValue.price || 0,
  currency: props.modelValue.currency || "HNL" as Currency,
  frequency: props.modelValue.frequency || "monthly" as Frequency,
  billingDate: props.modelValue.billingDate || new Date().toISOString().split("T")[0],
});

const isEdit = !!props.modelValue.id;

// Sync changes upward
watch(
  () => localForm,
  (v) => emit("update:modelValue", v),
  { deep: true }
);

const handleSubmit = () => {
  emit("submit");
};
</script>

</script>

<style scoped>
.input {
  width: 100%;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
}
</style>