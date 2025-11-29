<template>
  <div class="p-5 bg-white shadow-md rounded-xl border border-gray-100 
              flex justify-between items-start hover:shadow-lg transition">
    
    <!-- Lado izquierdo: Información -->
    <div class="space-y-1.5">
      <h3 class="font-semibold text-xl text-gray-900">
        {{ props.subscription.name }}
      </h3>

      <p class="text-sm text-gray-600 flex items-center gap-1">
        {{ props.subscription.price }} {{ props.subscription.currency }}

        <span v-if="props.subscription.frequency === 'annual'" class="text-xs bg-gray-200 px-2 py-0.5 rounded-md">
          Anual
        </span>
        <span v-if="props.subscription.frequency === 'monthly'" class="text-xs bg-gray-200 px-2 py-0.5 rounded-md">
          Mensual
        </span>
      </p>

      <!-- Información de precios -->
      <div class="mt-2 space-y-1">
        <p class="text-sm text-gray-800">
          <span class="font-semibold">≈</span>
          {{ price.convertedFull.toFixed(2) }} HNL
        </p>

        <p
        v-if="props.subscription.frequency === 'annual'"
        class="text-sm text-gray-800"
        >
          <span class="font-semibold">Mensual:</span>
          {{ price.monthly.toFixed(2) }} HNL
        </p>
      </div>

      <!-- Fechas -->
      <div class="pt-2">
        <p class="text-sm text-gray-600">
          Próximo pago: <span class="font-semibold">{{ props.subscription.billingDate }}</span>
        </p>
        <p class="text-xs text-gray-500 mt-1">
          Próximo pago: <span class="font-medium">{{ dynamicBillingDate }}</span>
        </p>
      </div>
    </div>

    <!-- Botones -->
    <div class="flex flex-col gap-2">
      <button
        class="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm shadow-sm"
        @click="$emit('edit', props.subscription.id)"
      >
        Editar
      </button>

      <button
        class="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm shadow-sm"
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
import { ref, onMounted, onUnmounted } from "vue";

const props = defineProps<{
  subscription: Subscription;
}>();

const { normalizePrice, nextBillingDate } = useSubscriptions();
const price = normalizePrice(props.subscription);

// Creamos un ref que se actualizará dinámicamente
const dynamicBillingDate = ref(nextBillingDate(props.subscription.billingDate));

// Actualizar cada minuto (o cambiar el intervalo si quieres cada día)
let interval: number;
onMounted(() => {
  interval = setInterval(() => {
    dynamicBillingDate.value = nextBillingDate(props.subscription.billingDate);
  }, 60_000); // cada 60 segundos
});

onUnmounted(() => {
  clearInterval(interval);
});

defineEmits(["edit", "delete"]);
</script>
