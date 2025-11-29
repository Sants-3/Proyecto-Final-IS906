<template>
  <div class="max-w-3xl mx-auto p-6 space-y-6">

    <!-- Título -->
    <h1 class="text-4xl font-bold text-center text-gray-900 mb-4">
      Tus suscripciones
    </h1>

    <!-- Resumen mensual -->
    <div class="text-center text-xl font-semibold bg-white shadow rounded-lg p-4">
      Gasto mensual estimado: 
      <span class="text-green-600">{{ totalMonthly }} HNL</span>
    </div>

    <!-- Contenedor con scroll -->
    <div class="bg-white shadow rounded-xl p-4 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
      <SubscriptionList />
    </div>
    
  </div>
</template>

<script setup lang="ts">
import SubscriptionList from "./components/SubscriptionList.vue";
import { useSubscriptions } from "./composables/useSubscriptions";

const { totalMonthly } = useSubscriptions();
</script>
