<template>
  <div class="p-4 bg-white shadow rounded border border-gray-200">
    <div class="flex justify-between items-center">
      <h2 class="text-xl font-bold">{{ subscription.name }}</h2>
      <div class="flex gap-2">
        <button class="px-2 py-1 bg-blue-500 text-white rounded" @click="$emit('edit', subscription.id)">Editar</button>
        <button class="px-2 py-1 bg-red-500 text-white rounded" @click="$emit('delete', subscription.id)">Eliminar</button>
      </div>
    </div>

    <p class="text-gray-700 text-lg font-semibold mt-2">
      {{ subscription.price }} {{ subscription.currency }}
    </p>

    <!-- ❗ Conversión -->
    <p class="text-gray-500 text-sm">
      ≈ {{ convertedPrice }} HNL
    </p>

    <p class="mt-2 text-sm">
      Facturación: <strong>{{ subscription.billingDate }}</strong>
    </p>

    <!-- ❗ Próximo pago -->
    <p class="text-sm">
      Próximo pago: <strong>{{ nextBillingDate }}</strong>
    </p>
  </div>
</template>

<script setup lang="ts">
import type { Subscription } from "../types/Subscription";
import { computed } from "vue";

const props = defineProps<{
  subscription: Subscription;
}>();

// ❗ Tipo de cambio (puedes actualizarlo cuando quieras)
const USD_TO_HNL = 25;

// Conversión individual
const convertedPrice = computed(() => {
  if (props.subscription.currency === "USD") {
    return (props.subscription.price * USD_TO_HNL).toFixed(2);
  }
  return props.subscription.price;
});

// Calcular próximo pago (+1 mes)
const nextBillingDate = computed(() => {
  const date = new Date(props.subscription.billingDate);
  date.setMonth(date.getMonth() + 1);
  return date.toISOString().split("T")[0];
});
</script>
