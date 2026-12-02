<script setup lang="ts">
import { z } from "zod";
import { useFrontendTool } from "@copilotkit/vue/v2";

// ADDED: the doc calls searchOrders() without defining it; a stub order list for the harness
const ORDERS = [
  { id: "A-1001", status: "open", item: "Mechanical keyboard" },
  { id: "A-1002", status: "shipped", item: "USB-C hub" },
  { id: "A-1003", status: "delivered", item: "Monitor arm" },
  { id: "A-1004", status: "open", item: "Desk lamp" },
];
async function searchOrders(status: string) {
  return ORDERS.filter((o) => o.status === status);
}

useFrontendTool({
  name: "searchOrders",
  description: "Search the signed-in user's orders by status",
  parameters: z.object({
    status: z.enum(["open", "shipped", "delivered"]),
  }),
  handler: async ({ status }) => {
    const orders = await searchOrders(status);
    return JSON.stringify(orders);
  },
  webmcp: {
    annotations: {
      readOnlyHint: true,
    },
  },
});
</script>
