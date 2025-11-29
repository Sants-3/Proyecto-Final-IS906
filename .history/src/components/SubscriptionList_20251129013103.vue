<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold mb-4">SubTracker</h1>
    <p class="mb-4">Gasto mensual estimado: {{ totalMonthly }} HNL</p>

    <subscription-form @saved="fetchSubscriptions" />

    <div v-if="loading">Cargando...</div>
    <div v-if="error" class="text-red-500">{{ error }}</div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
      <subscription-card
        v-for="sub in subscriptions"
        :key="sub.id"
        :subscription="sub"
        @deleted="deleteSubscription(sub.id)"
        @edited="saveSubscription"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSubscriptions } from "../composables/useSubscriptions";
import SubscriptionCard from "./SubscriptionCard.vue";
import SubscriptionForm from "./SubscriptionForm.vue";

const {
  subscriptions,
  loading,
  error,
  fetchSubscriptions,
  saveSubscription,
  deleteSubscription,
  totalMonthly,
} = useSubscriptions();

fetchSubscriptions();
</script>
