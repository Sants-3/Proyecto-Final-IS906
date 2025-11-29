import { ref, computed, watch } from "vue";
import type { Subscription } from "../types/Subscription";

const USD_TO_HNL = 26;

const STORAGE_KEY = "subtracker-subscriptions";

const loadLocal = (): Subscription[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

const subscriptions = ref<Subscription[]>(loadLocal());

// Guardar automáticamente cuando cambie
watch(subscriptions, (val) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
}, { deep: true });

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
    const price = sub.currency === "USD"
      ? sub.price * USD_TO_HNL
      : sub.price;

    return sub.frequency === "annual"
      ? price / 12
      : price;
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
    totalMonthly,
  };
}
