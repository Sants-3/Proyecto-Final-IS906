import { ref, computed } from "vue";
import type { Subscription } from "../types/Subscription";

const API = "http://localhost:3001";
const USD_TO_HNL = 26;

const subscriptions = ref<Subscription[]>([]);

export function useSubscriptions() {
  async function loadSubscriptions() {
    subscriptions.value = await fetch(`${API}/subscriptions`).then(res =>
      res.json()
    );
  }

  async function addSubscription(sub: Subscription) {
    await fetch(`${API}/subscriptions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sub),
    });
    await loadSubscriptions();
  }

  async function updateSubscription(id: string, data: Partial<Subscription>) {
    await fetch(`${API}/subscriptions/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    await loadSubscriptions();
  }

  async function removeSubscription(id: string) {
    await fetch(`${API}/subscriptions/${id}`, {
      method: "DELETE",
    });
    await loadSubscriptions();
  }

  const normalizePrice = (sub: Subscription) => {
    const price = sub.currency === "USD" ? sub.price * USD_TO_HNL : sub.price;
    return sub.frequency === "annual" ? price / 12 : price;
  };

  const totalMonthly = computed(() => {
    return subscriptions.value
      .reduce((acc, s) => acc + normalizePrice(s), 0)
      .toFixed(2);
  });

  return {
    subscriptions,
    loadSubscriptions,
    addSubscription,
    updateSubscription,
    removeSubscription,
    totalMonthly,
  };
}
