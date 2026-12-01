/**
 * Tapping a notification on the website opens its screen (QA: it only marked it read).
 */
import { describe, expect, it } from "vitest";
import { notificationHref } from "@/lib/notifications/links";

describe("notification links", () => {
  it("customer: order wins over list; list; confirm-delivery link", () => {
    expect(notificationHref("CUSTOMER", { orderNumber: "MB-1", metadata: { listId: "L1" } })).toBe("/account/orders/MB-1");
    expect(notificationHref("CUSTOMER", { type: "NEW_OFFER", metadata: { listId: "L1" } })).toBe("/account/lists/L1");
    expect(
      notificationHref("CUSTOMER", {
        type: "DELIVERY_CONFIRMATION",
        orderNumber: "MB-1",
        metadata: { url: "https://www.mandibazaar.pk/confirm-delivery/abc123" },
      })
    ).toBe("/confirm-delivery/abc123");
    expect(notificationHref("CUSTOMER", { type: "PROMO", metadata: {} })).toBeNull();
  });

  it("store owner: orders open the orders tab searched; lists keep the store id", () => {
    expect(notificationHref("STORE_OWNER", { orderNumber: "MB 2" })).toBe("/store-portal/orders?tab=all&q=MB%202");
    expect(notificationHref("STORE_OWNER", { type: "NEW_LIST", metadata: { listId: "L9", storeId: "S1" } })).toBe(
      "/store-portal/lists/L9?storeId=S1"
    );
  });

  it("rider: requests and deliveries", () => {
    expect(notificationHref("RIDER", { type: "NEW_DELIVERY_REQUEST", metadata: { requestId: "R1" } })).toBe("/rider-portal/bids");
    expect(notificationHref("RIDER", { type: "RIDER_BID_NOT_SELECTED" })).toBe("/rider-portal/bids");
    expect(notificationHref("RIDER", { type: "RIDER_ASSIGNED", orderNumber: "MB-3" })).toBe("/rider-portal/deliveries");
  });

  it("ignores links to other sites and bad metadata", () => {
    expect(notificationHref("CUSTOMER", { metadata: { url: "https://evil.example/phish" } })).toBeNull();
    expect(notificationHref("CUSTOMER", { metadata: "nonsense" })).toBeNull();
  });
});
