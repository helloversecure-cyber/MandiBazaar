/**
 * The admin menu only shows pages the staff role can open (QA: everyone saw everything).
 */
import { describe, expect, it } from "vitest";
import { canSeeAdminNav } from "@/lib/admin/nav-access";

describe("admin menu access", () => {
  it("Super Admin sees everything", () => {
    for (const href of ["/admin/finance", "/admin/staff", "/admin/settings", "/admin/private-files", "/admin/bidding/settings"]) {
      expect(canSeeAdminNav("SUPER_ADMIN", href)).toBe(true);
    }
  });

  it("Inventory manager: catalog and inventory only", () => {
    expect(canSeeAdminNav("INVENTORY_MANAGER", "/admin/products")).toBe(true);
    expect(canSeeAdminNav("INVENTORY_MANAGER", "/admin/inventory")).toBe(true);
    for (const href of ["/admin/finance", "/admin/staff", "/admin/bidding", "/admin/settings", "/admin/orders"]) {
      expect(canSeeAdminNav("INVENTORY_MANAGER", href)).toBe(false);
    }
  });

  it("Admin: no settings, staff, finance or private documents", () => {
    expect(canSeeAdminNav("ADMIN", "/admin/orders")).toBe(true);
    expect(canSeeAdminNav("ADMIN", "/admin/bidding/lists")).toBe(true);
    for (const href of ["/admin/settings", "/admin/bidding/settings", "/admin/carousel", "/admin/staff", "/admin/finance", "/admin/private-files"]) {
      expect(canSeeAdminNav("ADMIN", href)).toBe(false);
    }
  });

  it("Delivery manager: orders, riders, checkout rider bids, cash", () => {
    for (const href of ["/admin/orders", "/admin/riders", "/admin/bidding#checkout", "/admin/cash-collection", "/admin/payments"]) {
      expect(canSeeAdminNav("DELIVERY_MANAGER", href)).toBe(true);
    }
    expect(canSeeAdminNav("DELIVERY_MANAGER", "/admin/products")).toBe(false);
  });

  it("the dashboard is always shown", () => {
    expect(canSeeAdminNav("ORDER_MANAGER", "/admin")).toBe(true);
  });
});
