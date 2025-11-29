<template>
  <div class="max-w-2xl mx-auto p-6 space-y-6">

    <h1 class="text-4xl font-extrabold text-center text-blue-600 drop-shadow">
      SubTracker
    </h1>

    <div class="text-center text-xl font-semibold bg-blue-50 p-3 rounded">
      Gasto mensual estimado: 
      <span class="text-blue-700 font-bold">{{ totalMonthly }} HNL</span>
    </div>

    <SubscriptionList />
  </div>
</template>

<script setup lang="ts">
import SubscriptionList from "./components/SubscriptionList.vue";
import { useSubscriptions } from "./composables/useSubscriptions";

const { totalMonthly } = useSubscriptions();
</script>
