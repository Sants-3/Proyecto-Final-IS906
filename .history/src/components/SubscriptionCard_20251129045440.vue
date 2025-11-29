<template>
  <div class="p-4 bg-white shadow rounded flex justify-between items-center">
    <div>
      <h3 class="font-semibold text-lg">{{ subscription.name }}</h3>

      <p class="text-sm text-gray-600">
        {{ subscription.price }} {{ subscription.currency }} •
        {{ subscription.frequency === "monthly" ? "Mensual" : "Anual" }}
      </p>

      <!-- Conversión -->
      <p v-if="subscription.currency === 'USD'" class="text-xs text-blue-600">
        ≈ {{ converted }} HNL
      </p>

      <!-- Próxima fecha -->
      <p class="text-xs text-gray-500">
        Próximo pago: {{ nextBillingDate }}
      </p>
    </div>

    <div class="flex gap-2">
      <button
        class="px-3 py-1 bg-blue-500 text-white rounded"
        @click="$emit('edit', subscription.id)"
      >
        Editar
      </button>

      <button
        class="px-3 py-1 bg-red-500 text-white rounded"
        @click="$emit('delete', subscription.id)"
      >
        Eliminar
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Subscription } from "../types/Subscription";

const props = defineProps<{
  subscription: Subscription;
}>();

// Conversión por tarjeta individual
const USD_TO_HNL = 26;

const converted =
  props.subscription.currency === "USD"
    ? (props.subscription.price * USD_TO_HNL).toFixed(2)
    : null;

// Próximo pago = billingDate + 1 mes
function addOneMonth(dateStr: string): string {
  const date = new Date(dateStr);
  date.setMonth(date.getMonth() + 1);
  return date.toISOString().split("T")[0]!;
}

const nextBillingDate = addOneMonth(props.subscription.billingDate);
</script>
