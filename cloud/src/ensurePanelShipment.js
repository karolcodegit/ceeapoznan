// cloud/src/ensurePanelShipment.js
// After book_orders → paid (Tpay silent / book-mark-paid), ask panel to create InPost shipment.
// Failures are logged only — never roll back paid status.
//
// Env:
//   PANEL_URL   — e.g. https://panel.ceea.org.pl (no trailing slash required)
//   ADMIN_KEY   — shared secret (same value as panel CEEA_ADMIN_KEY)
//                 fallbacks: CEEA_ADMIN_KEY, PANEL_ADMIN_KEY

async function ensurePanelShipment({ orderId, orderNumber } = {}) {
  const panelUrl = String(process.env.PANEL_URL || "").replace(/\/+$/, "");
  const adminKey =
    process.env.ADMIN_KEY ||
    process.env.CEEA_ADMIN_KEY ||
    process.env.PANEL_ADMIN_KEY ||
    "";

  if (!panelUrl) {
    console.error("ensure-shipment: PANEL_URL not set — skipping");
    return { skipped: true, reason: "missing_panel_url" };
  }
  if (!adminKey) {
    console.error("ensure-shipment: ADMIN_KEY not set — skipping");
    return { skipped: true, reason: "missing_admin_key" };
  }

  const body = {};
  if (orderId) body.orderId = orderId;
  if (orderNumber) body.orderNumber = orderNumber;
  if (!body.orderId && !body.orderNumber) {
    console.error("ensure-shipment: missing orderId/orderNumber — skipping");
    return { skipped: true, reason: "missing_order" };
  }

  const label = orderNumber || orderId;
  try {
    const res = await fetch(`${panelUrl}/api/internal/book-orders/ensure-shipment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error(
        `ensure-shipment: non-2xx ${res.status} for ${label}: ${text.slice(0, 500)}`
      );
      return { ok: false, status: res.status };
    }

    console.log(`📦 ensure-shipment ok ${label}`);
    return { ok: true, status: res.status };
  } catch (err) {
    console.error(`ensure-shipment: request failed for ${label}:`, err.message);
    return { ok: false, error: err.message };
  }
}

module.exports = { ensurePanelShipment };
