// src/composables/useSubscriptions.ts
import { ref, computed } from "vue";
import type { Subscription, Currency, Frequency } from "../types/Subscription";

const API_URL = "http://localhost:3001/subscriptions";
const USD_TO_HNL = 26; // tasa fija de conversión

export function useSubscriptions() {
  const subscriptions = ref<Subscription[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchSubscriptions = async () => {
    loading.value = true;
    try {
      const res = await fetch(API_URL);
      subscriptions.value = await res.json();
      error.value = null;
    } catch (err: any) {
      error.value = err.message || "Error al cargar suscripciones";
    } finally {
      loading.value = false;
    }
  };

  const saveSubscription = async (sub: Subscription) => {
    const exists = subscriptions.value.find(s => s.id === sub.id);
    try {
      if (exists) {
        await fetch(`${API_URL}/${sub.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(sub),
        });
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(sub),
        });
      }
      await fetchSubscriptions();
    } catch (err: any) {
      error.value = err.message || "Error al guardar suscripción";
    }
  };

  const deleteSubscription = async (id: string) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      subscriptions.value = subscriptions.value.filter(s => s.id !== id);
    } catch (err: any) {
      error.value = err.message || "Error al eliminar suscripción";
    }
  };

  const convertToHNL = (sub: Subscription) => {
    return sub.currency === "USD" ? sub.price * USD_TO_HNL : sub.price;
  };

  const totalMonthly = computed(() => {
    return subscriptions.value.reduce((sum, s) => {
      const priceHNL = convertToHNL(s);
      return sum + (s.frequency === "monthly" ? priceHNL : priceHNL / 12);
    }, 0);
  });

  return {
    subscriptions,
    loading,
    error,
    fetchSubscriptions,
    saveSubscription,
    deleteSubscription,
    totalMonthly,
  };
}
