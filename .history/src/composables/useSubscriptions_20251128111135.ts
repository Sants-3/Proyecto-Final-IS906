import { ref, computed } from "vue";
import type { Subscription } from "../types/Subscription";

const USD_TO_HNL = 26;

const subscriptions = ref<Subscription[]>([]);

export function useSubscriptions() {
  const addSubscription = (sub: Subscription) => {
    subscriptions.value.push(sub);
  };

  const updateSubscription = (id: string, data: Partial<Subscription>) => {
    const index = subscriptions.value.findIndex(s => s.id === id);
    if (index !== -1) {
      subscriptions.value[index] = { ...subscriptions.value[index], ...data };
    }
  };

  const removeSubscription = (id: string) => {
    subscriptions.value = subscriptions.value.filter(s => s.id !== id);
  };

  const normalizePrice = (sub: Subscription) => {
    // Convert currency
    const priceInHNL =
      sub.currency === "USD" ? sub.price * USD_TO_HNL : sub.price;

    // Normalize frequency
    return sub.frequency === "annual"
      ? priceInHNL / 12
      : priceInHNL;
  };

  const totalMonthly = computed(() => {
    return subscriptions.value
      .reduce((sum, sub) => sum + normalizePrice(sub), 0)
      .toFixed(2);
  });

  return {
    subscriptions,
    addSubscription,
    updateSubscription,
    removeSubscription,
    totalMonthly
  };
}
