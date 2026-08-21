import { AdminRole } from "@/types/admin";

export type PermissionKey =
  | "dashboard.view"
  | "users.view"
  | "users.create"
  | "users.update"
  | "users.status"
  | "content.view"
  | "content.update"
  | "divisions.view"
  | "divisions.update"
  | "services.view"
  | "services.update"
  | "ev.view"
  | "ev.update"
  | "ups.view"
  | "ups.update"
  | "garments.view"
  | "garments.update"
  | "gallery.view"
  | "gallery.update"
  | "media.view"
  | "media.upload"
  | "media.update"
  | "media.delete"
  | "enquiries.view"
  | "enquiries.update"
  | "enquiries.archive"
  | "seo.view"
  | "seo.update"
  | "settings.view"
  | "settings.update"
  | "activity.view";

export const ROLE_PERMISSIONS: Record<AdminRole, PermissionKey[]> = {
  SUPER_ADMIN: [
    "dashboard.view",
    "users.view",
    "users.create",
    "users.update",
    "users.status",
    "content.view",
    "content.update",
    "divisions.view",
    "divisions.update",
    "services.view",
    "services.update",
    "ev.view",
    "ev.update",
    "ups.view",
    "ups.update",
    "garments.view",
    "garments.update",
    "gallery.view",
    "gallery.update",
    "media.view",
    "media.upload",
    "media.update",
    "media.delete",
    "enquiries.view",
    "enquiries.update",
    "enquiries.archive",
    "seo.view",
    "seo.update",
    "settings.view",
    "settings.update",
    "activity.view",
  ],

  CONTENT_MANAGER: [
    "dashboard.view",
    "content.view",
    "content.update",
    "divisions.view",
    "divisions.update",
    "services.view",
    "services.update",
    "ev.view",
    "ev.update",
    "ups.view",
    "ups.update",
    "garments.view",
    "garments.update",
    "gallery.view",
    "gallery.update",
    "seo.view",
    "seo.update",
  ],

  ENQUIRY_MANAGER: [
    "dashboard.view",
    "enquiries.view",
    "enquiries.update",
    "enquiries.archive",
  ],

  MEDIA_MANAGER: [
    "dashboard.view",
    "media.view",
    "media.upload",
    "media.update",
    "media.delete",
    "gallery.view",
    "gallery.update",
  ],
};

export function hasPermission(role: AdminRole, permission: PermissionKey): boolean {
  if (!role || !ROLE_PERMISSIONS[role]) return false;
  return ROLE_PERMISSIONS[role].includes(permission);
}

export function canAccessRoute(role: AdminRole, routePath: string): boolean {
  if (!role) return false;
  if (role === "SUPER_ADMIN") return true;

  if (routePath === "/admin" || routePath === "/admin/dashboard") {
    return hasPermission(role, "dashboard.view");
  }

  if (routePath.startsWith("/admin/users")) {
    return hasPermission(role, "users.view");
  }

  if (routePath.startsWith("/admin/content")) {
    return hasPermission(role, "content.view");
  }

  if (routePath.startsWith("/admin/media")) {
    return hasPermission(role, "media.view");
  }

  if (routePath.startsWith("/admin/enquiries")) {
    return hasPermission(role, "enquiries.view");
  }

  if (routePath.startsWith("/admin/seo")) {
    return hasPermission(role, "seo.view");
  }

  if (routePath.startsWith("/admin/settings")) {
    return hasPermission(role, "settings.view");
  }

  return true;
}
