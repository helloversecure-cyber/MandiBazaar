import { PERMISSIONS, hasPermission, type PermissionCode } from "@/lib/auth/permissions";
import type { RoleName } from "@prisma/client";

/**
 * Who sees each menu item: the permission its page's API requires, so staff are
 * not shown pages that only answer "Forbidden" (QA). "super" = Super Admin only.
 * Items not listed are shown to every admin role.
 */
const NAV_ACCESS: Record<string, PermissionCode | "super"> = {
  "/admin/reports": PERMISSIONS.REPORTS_READ,
  "/admin/stores": PERMISSIONS.STORES_READ,
  "/admin/products": PERMISSIONS.PRODUCTS_READ,
  "/admin/categories": PERMISSIONS.PRODUCTS_READ,
  "/admin/inventory": PERMISSIONS.INVENTORY_READ,
  "/admin/carousel": PERMISSIONS.SETTINGS_WRITE,
  "/admin/orders": PERMISSIONS.ORDERS_READ,
  "/admin/riders": PERMISSIONS.RIDERS_WRITE,
  "/admin/bidding": PERMISSIONS.ORDERS_READ,
  // Bidding sub-tabs (BiddingTabs): checkout rider bids and settings need more.
  "/admin/bidding/lists": PERMISSIONS.ORDERS_READ,
  "/admin/bidding/needs-rider": PERMISSIONS.ORDERS_READ,
  "/admin/bidding#checkout": PERMISSIONS.RIDERS_WRITE,
  "/admin/bidding/settings": PERMISSIONS.SETTINGS_WRITE,
  "/admin/payments": PERMISSIONS.PAYMENTS_READ,
  "/admin/payouts": PERMISSIONS.PAYOUTS_READ,
  "/admin/cash-collection": PERMISSIONS.REMITTANCES_WRITE,
  "/admin/finance": "super",
  "/admin/refunds": PERMISSIONS.REFUNDS_READ,
  "/admin/coupons": PERMISSIONS.COUPONS_WRITE,
  "/admin/customers": PERMISSIONS.CUSTOMERS_READ,
  "/admin/staff": "super",
  "/admin/reviews": PERMISSIONS.REVIEWS_WRITE,
  "/admin/settings": PERMISSIONS.SETTINGS_WRITE,
  "/admin/audit-logs": PERMISSIONS.AUDIT_READ,
  "/admin/private-files": "super",
};

export function canSeeAdminNav(role: string | null | undefined, href: string): boolean {
  const need = NAV_ACCESS[href.split("?")[0]];
  if (!need) return true;
  if (role === "SUPER_ADMIN") return true;
  if (need === "super") return false;
  return hasPermission(role as RoleName, need);
}
