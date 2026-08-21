export type AdminRole =
  | "SUPER_ADMIN"
  | "CONTENT_MANAGER"
  | "MEDIA_MANAGER"
  | "ENQUIRY_MANAGER";

export interface AdminPermission {
  module: string;
  actions: ("read" | "create" | "update" | "delete")[];
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  roleTitle: string;
  avatarUrl?: string;
  createdAt: string;
  lastLoginAt?: string;
}

export interface DashboardStats {
  totalEnquiries: number;
  totalGalleryItems: number;
  publishedContentPages: number;
  businessDivisions: number;
}

export interface EnquiryItem {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  division?: string;
  message: string;
  status: "new" | "in_review" | "resolved" | "archived";
  createdAt: string;
}

export interface AdminNavItem {
  title: string;
  href: string;
  iconName: string;
  badge?: string;
  phaseLabel?: string;
  isDisabled?: boolean;
}

export interface AdminNavGroup {
  groupName: string;
  items: AdminNavItem[];
}
