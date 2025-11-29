<template>
  <div class="max-w-2xl mx-auto p-6 space-y-6">
    <h1 class="text-3xl font-bold text-center">SubTracker</h1>

    <div class="text-center text-xl font-semibold">
      Gasto mensual estimado: {{ totalMonthly }} HNL
    </div>

    <SubscriptionForm></SubscriptionForm>
    <SubscriptionList />
  </div>
</template>

<script setup lang="ts">
import SubscriptionForm from "./components/SubscriptionForm.vue";
import SubscriptionList from "./components/SubscriptionList.vue";
import { useSubscriptions } from "./composables/useSubscriptions";

const { totalMonthly } = useSubscriptions();
</script>
