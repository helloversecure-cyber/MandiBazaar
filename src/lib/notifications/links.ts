/**
 * Where a notification takes the person who taps it on the website (QA: the
 * notification list only marked items read). Mirrors the app's routing
 * (notification_targets.dart): an order wins over a list.
 */

export type NotificationLinkInput = {
  type?: string | null;
  metadata?: unknown;
  orderNumber?: string | null;
};

function text(v: unknown): string | null {
  return typeof v === "string" && v.trim() ? v.trim() : null;
}

/** Path on our own site, or null when the notification has no screen. */
export function notificationHref(role: string | null | undefined, n: NotificationLinkInput): string | null {
  const meta = (n.metadata && typeof n.metadata === "object" ? n.metadata : {}) as Record<string, unknown>;
  const enc = encodeURIComponent;

  // "Did your order arrive?" carries its own link (/confirm-delivery/<token>).
  const url = text(meta.url);
  if (url) {
    try {
      const path = url.startsWith("/") ? url : new URL(url).pathname;
      if (path.startsWith("/confirm-delivery/")) return path;
    } catch {
      /* not a URL */
    }
  }

  const orderNumber = text(n.orderNumber) ?? text(meta.orderNumber);
  const listId = text(meta.listId);
  const type = text(n.type) ?? "";

  if (role === "STORE_OWNER") {
    if (orderNumber) return `/store-portal/orders?tab=all&q=${enc(orderNumber)}`;
    if (listId) {
      const storeId = text(meta.storeId);
      return `/store-portal/lists/${enc(listId)}${storeId ? `?storeId=${enc(storeId)}` : ""}`;
    }
    return null;
  }
  if (role === "RIDER") {
    if (text(meta.requestId) || type === "NEW_DELIVERY_REQUEST" || type === "RIDER_BID_NOT_SELECTED") {
      return "/rider-portal/bids";
    }
    if (orderNumber || type === "BID_ACCEPTED" || type === "RIDER_ASSIGNED") return "/rider-portal/deliveries";
    return null;
  }
  if (orderNumber) return `/account/orders/${enc(orderNumber)}`;
  if (listId) return `/account/lists/${enc(listId)}`;
  return null;
}
