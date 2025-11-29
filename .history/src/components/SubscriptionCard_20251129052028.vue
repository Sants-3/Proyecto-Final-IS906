<template>
  <div class="p-4 bg-white shadow rounded flex justify-between items-center">
    <div>
      <h3 class="font-semibold text-lg">{{ props.subscription.name }}</h3>
      <p class="text-sm text-gray-600">
        {{ props.subscription.price }} {{ props.subscription.currency }} •
        {{ props.subscription.frequency }}
      </p>
      <p>≈ {{ price.convertedFull.toFixed(2) }} HNL</p>
      <p>Mensual: {{ price.monthly.toFixed(2) }} HNL</p>
      <p>Fecha de facturación: {{ props.subscription.billingDate }}</p>
      <p class="text-xs text-gray-500">Próxima fecha de pago: {{ billingDate }}</p>
    </div>

    <div class="flex gap-2">
      <button
        class="px-3 py-1 bg-blue-500 text-white rounded"
        @click="$emit('edit', props.subscription.id)"
      >
        Editar
      </button>
      <button
        class="px-3 py-1 bg-red-500 text-white rounded"
        @click="$emit('delete', props.subscription.id)"
      >
        Eliminar
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Subscription } from "../types/Subscription";
import { useSubscriptions } from "../composables/useSubscriptions";

const props = defineProps<{
  subscription: Subscription;
}>();

const { normalizePrice, nextBillingDate } = useSubscriptions();
const price = normalizePrice(props.subscription);
const billingDate = nextBillingDate(props.subscription.billingDate);

defineEmits(["edit", "delete"]);
</script>