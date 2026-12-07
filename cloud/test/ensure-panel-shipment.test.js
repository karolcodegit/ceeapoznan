"use strict";

const { describe, it, beforeEach, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const { clearCloudSrcCache } = require("./helpers");

const savedEnv = {};
const ENV_KEYS = ["PANEL_URL", "ADMIN_KEY", "CEEA_ADMIN_KEY", "PANEL_ADMIN_KEY"];

beforeEach(() => {
  for (const key of ENV_KEYS) {
    savedEnv[key] = process.env[key];
    delete process.env[key];
  }
  clearCloudSrcCache();
});

afterEach(() => {
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  clearCloudSrcCache();
});

describe("ensurePanelShipment", () => {
  it("skips when PANEL_URL is missing", async () => {
    process.env.ADMIN_KEY = "secret";
    const { ensurePanelShipment } = require("../src/ensurePanelShipment");
    const result = await ensurePanelShipment({ orderId: "uuid-1" });
    assert.equal(result.skipped, true);
    assert.equal(result.reason, "missing_panel_url");
  });

  it("skips when admin key is missing", async () => {
    process.env.PANEL_URL = "https://panel.example";
    const { ensurePanelShipment } = require("../src/ensurePanelShipment");
    const result = await ensurePanelShipment({ orderNumber: "BK-1" });
    assert.equal(result.skipped, true);
    assert.equal(result.reason, "missing_admin_key");
  });

  it("POSTs orderId with x-admin-key and strips trailing slash", async () => {
    process.env.PANEL_URL = "https://panel.ceea.org.pl/";
    process.env.ADMIN_KEY = "shared-secret";

    const calls = [];
    const prevFetch = global.fetch;
    global.fetch = async (url, opts) => {
      calls.push({ url, opts });
      return {
        ok: true,
        status: 200,
        text: async () => "",
      };
    };

    try {
      clearCloudSrcCache();
      const { ensurePanelShipment } = require("../src/ensurePanelShipment");
      const result = await ensurePanelShipment({
        orderId: "ord-uuid",
        orderNumber: "BK-42",
      });
      assert.equal(result.ok, true);
      assert.equal(result.status, 200);
      assert.equal(calls.length, 1);
      assert.equal(
        calls[0].url,
        "https://panel.ceea.org.pl/api/internal/book-orders/ensure-shipment"
      );
      assert.equal(calls[0].opts.method, "POST");
      assert.equal(calls[0].opts.headers["x-admin-key"], "shared-secret");
      assert.equal(calls[0].opts.headers["Content-Type"], "application/json");
      assert.deepEqual(JSON.parse(calls[0].opts.body), {
        orderId: "ord-uuid",
        orderNumber: "BK-42",
      });
    } finally {
      global.fetch = prevFetch;
    }
  });

  it("logs non-2xx without throwing (paid must not roll back)", async () => {
    process.env.PANEL_URL = "https://panel.ceea.org.pl";
    process.env.ADMIN_KEY = "shared-secret";

    const prevFetch = global.fetch;
    global.fetch = async () => ({
      ok: false,
      status: 409,
      text: async () => "not paid",
    });

    try {
      clearCloudSrcCache();
      const { ensurePanelShipment } = require("../src/ensurePanelShipment");
      const result = await ensurePanelShipment({ orderNumber: "BK-9" });
      assert.equal(result.ok, false);
      assert.equal(result.status, 409);
    } finally {
      global.fetch = prevFetch;
    }
  });
});
