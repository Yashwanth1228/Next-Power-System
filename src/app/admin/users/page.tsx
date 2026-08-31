"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminForbidden } from "@/components/admin/AdminForbidden";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { Button } from "@/components/ui/Button";
import { AdminUserRecord, ActivityLogEntry } from "@/lib/cms/cmsTypes";
import { AdminRole } from "@/types/admin";
import { canAccessRoute } from "@/config/permissions";
import {
  Users,
  UserPlus,
  ShieldCheck,
  Search,
  Filter,
  CheckCircle,
  AlertTriangle,
  UserX,
  X,
  History,
  Activity,
  Eye,
  EyeOff,
  Lock,
} from "lucide-react";

export default function AdminUsersPage() {
  const [currentUserRole, setCurrentUserRole] = useState<AdminRole | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string>("");
  const [usersList, setUsersList] = useState<AdminUserRecord[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLogEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Modal States
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editUser, setEditUser] = useState<AdminUserRecord | null>(null);
  const [showCreatePassword, setShowCreatePassword] = useState(false);
  const [showCreateConfirm, setShowCreateConfirm] = useState(false);

  // Edit User Password States
  const [editPassword, setEditPassword] = useState("");
  const [editConfirmPassword, setEditConfirmPassword] = useState("");
  const [showEditPassword, setShowEditPassword] = useState(false);
  const [showEditConfirmPassword, setShowEditConfirmPassword] = useState(false);

  // Form State
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    role: AdminRole;
    status: "active" | "inactive";
  }>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "CONTENT_MANAGER",
    status: "active",
  });

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/admin/session").then((res) => (res.ok ? res.json() : null)),
      fetch("/api/admin/users").then((res) => (res.ok ? res.json() : null)),
      fetch("/api/admin/activity").then((res) => (res.ok ? res.json() : null)),
    ])
      .then(([sess, usersRes, actRes]) => {
        if (!active) return;
        if (sess?.authenticated && sess?.user) {
          setCurrentUserRole(sess.user.role);
          setCurrentUserId(sess.user.id);
        }
        if (usersRes?.success) setUsersList(usersRes.data);
        if (actRes?.success) setActivityLogs(actRes.data);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500 font-mono">Verifying Access Credentials...</div>
      </div>
    );
  }

  if (currentUserRole && !canAccessRoute(currentUserRole, "/admin/users")) {
    return <AdminForbidden userRole={currentUserRole} requiredModule="Admin User Management" />;
  }

  const filteredUsers = usersList.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const matchesStatus = statusFilter === "all" || u.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    if (formData.password.length < 8) {
      setMessage({ type: "error", text: "Password must be at least 8 characters long." });
      setSubmitting(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match." });
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create",
          name: formData.name,
          email: formData.email,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
          role: formData.role,
          status: formData.status,
        }),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setMessage({ type: "success", text: result.message });
        setUsersList([result.data, ...usersList]);
        setCreateModalOpen(false);
        setFormData({ name: "", email: "", password: "", confirmPassword: "", role: "CONTENT_MANAGER", status: "active" });
      } else {
        setMessage({ type: "error", text: result.message || "Failed to create user account." });
      }
    } catch {
      setMessage({ type: "error", text: "Network error occurred." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editUser) return;

    if (editPassword.trim().length > 0) {
      if (editPassword.length < 8) {
        setMessage({ type: "error", text: "New password must be at least 8 characters long." });
        return;
      }
      if (editPassword !== editConfirmPassword) {
        setMessage({ type: "error", text: "New passwords do not match." });
        return;
      }
    }

    setSubmitting(true);
    setMessage(null);

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update",
          id: editUser.id,
          name: editUser.name,
          email: editUser.email,
          role: editUser.role,
          status: editUser.status,
          password: editPassword,
          confirmPassword: editConfirmPassword,
        }),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setMessage({ type: "success", text: result.message });
        setUsersList(usersList.map((u) => (u.id === editUser.id ? result.data : u)));
        setEditUser(null);
        setEditPassword("");
        setEditConfirmPassword("");
      } else {
        setMessage({ type: "error", text: result.message || "Failed to update user." });
      }
    } catch {
      setMessage({ type: "error", text: "Network error occurred." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (userRecord: AdminUserRecord) => {
    setMessage(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "toggleStatus",
          id: userRecord.id,
        }),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setMessage({ type: "success", text: result.message });
        setUsersList(usersList.map((u) => (u.id === userRecord.id ? result.data : u)));
      } else {
        setMessage({ type: "error", text: result.message || "Status toggle failed." });
      }
    } catch {
      setMessage({ type: "error", text: "Network error occurred." });
    }
  };

  const getRoleBadge = (role: AdminRole) => {
    switch (role) {
      case "SUPER_ADMIN":
        return <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-md bg-purple-100 text-purple-800 border border-purple-200">SUPER ADMIN</span>;
      case "CONTENT_MANAGER":
        return <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-md bg-cyan-100 text-cyan-800 border border-cyan-200">CONTENT MANAGER</span>;
      case "ENQUIRY_MANAGER":
        return <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200">ENQUIRY MANAGER</span>;
      case "MEDIA_MANAGER":
        return <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-md bg-amber-100 text-amber-800 border border-amber-200">MEDIA MANAGER</span>;
      default:
        return <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-md bg-slate-100 text-slate-700">USER</span>;
    }
  };

  const totalUsers = usersList.length;
  const superAdmins = usersList.filter((u) => u.role === "SUPER_ADMIN").length;
  const activeCount = usersList.filter((u) => u.status === "active").length;
  const inactiveCount = usersList.filter((u) => u.status === "inactive").length;

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="Admin User Management & Role Permissions"
        description="Manage system administrator accounts, assign access control roles, and enforce server-side security permissions."
        badgeText="PHASE 7 RBAC"
        badgeVariant="orange"
        icon={Users}
        actions={
          <Button
            onClick={() => setCreateModalOpen(true)}
            variant="primary"
            size="sm"
            className="rounded-xl font-semibold shadow-md"
          >
            <UserPlus className="w-4 h-4 mr-1.5" />
            Create Admin User
          </Button>
        }
      />

      {/* STAT METRICS CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Total Administrators</div>
          <div className="text-2xl font-extrabold text-[#0F172A]">{totalUsers}</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-purple-200 shadow-2xs space-y-1">
          <div className="text-[10px] font-mono font-bold text-purple-600 uppercase tracking-wider">Super Admins</div>
          <div className="text-2xl font-extrabold text-purple-950">{superAdmins}</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-2xs space-y-1">
          <div className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-wider">Active Accounts</div>
          <div className="text-2xl font-extrabold text-emerald-950">{activeCount}</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Inactive Accounts</div>
          <div className="text-2xl font-extrabold text-slate-700">{inactiveCount}</div>
        </div>
      </div>

      {message && (
        <div
          className={`p-4 rounded-2xl text-xs font-semibold flex items-center justify-between ${
            message.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-rose-50 text-rose-800 border border-rose-200"
          }`}
        >
          <div className="flex items-center gap-2">
            {message.type === "success" ? <CheckCircle className="w-4 h-4 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 text-rose-600" />}
            <span>{message.text}</span>
          </div>
          <button onClick={() => setMessage(null)} className="text-slate-400 hover:text-slate-600">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* FILTER & SEARCH BAR */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-2xs flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <AdminInput
            placeholder="Search administrator name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 text-xs rounded-xl"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Filter className="w-3.5 h-3.5" />
            <span>Role:</span>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:border-orange-500"
            >
              <option value="all">All Roles</option>
              <option value="SUPER_ADMIN">Super Admin</option>
              <option value="CONTENT_MANAGER">Content Manager</option>
              <option value="ENQUIRY_MANAGER">Enquiry Manager</option>
              <option value="MEDIA_MANAGER">Media Manager</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:border-orange-500"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* USER ACCOUNTS TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-[#0F172A]">Registered Administrator Accounts ({filteredUsers.length})</h3>
          <span className="text-xs font-mono text-slate-400">Security Enforcement Active</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <th className="px-6 py-3.5">Administrator</th>
                <th className="px-6 py-3.5">Role</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Last Active Login</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredUsers.map((u) => {
                const isSelf = u.id === currentUserId;
                return (
                  <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#0F172A]">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-xs shrink-0">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-[#0F172A]">{u.name}</span>
                            {isSelf && <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-orange-100 text-orange-800 font-bold">YOU</span>}
                          </div>
                          <div className="text-slate-400 font-mono text-[11px]">{u.email}</div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="space-y-0.5">
                        <div>{getRoleBadge(u.role)}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{u.roleTitle}</div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      {u.status === "active" ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-bold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle className="w-3 h-3 text-emerald-600" /> ACTIVE
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-bold rounded-full bg-slate-100 text-slate-500 border border-slate-200">
                          <UserX className="w-3 h-3" /> INACTIVE
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4 font-mono text-slate-500 text-[11px]">
                      {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString() : "Never Logged In"}
                    </td>

                    <td className="px-6 py-4 text-right space-x-2">
                      <Button
                        onClick={() => {
                          setEditUser(u);
                          setEditPassword("");
                          setEditConfirmPassword("");
                        }}
                        variant="outline"
                        size="sm"
                        className="rounded-xl font-semibold text-xs py-1 px-2.5"
                      >
                        Edit Role
                      </Button>

                      <Button
                        onClick={() => handleToggleStatus(u)}
                        variant={u.status === "active" ? "outline" : "primary"}
                        size="sm"
                        className="rounded-xl font-semibold text-xs py-1 px-2.5"
                      >
                        {u.status === "active" ? "Deactivate" : "Activate"}
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* LIGHTWEIGHT AUDIT TIMELINE */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
            <History className="w-4 h-4 text-orange-600" />
            <span>Administrative Security Audit Activity Log</span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">Super Admin Audit Trail</span>
        </div>

        <div className="space-y-2">
          {activityLogs.map((log) => (
            <div key={log.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="p-1.5 bg-orange-100 text-orange-700 rounded-lg">
                  <Activity className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="font-bold text-[#0F172A]">{log.actorName}</span>
                  <span className="text-slate-500 font-normal"> ({log.action}): </span>
                  <span className="font-semibold text-slate-800">{log.entityTitle}</span>
                </div>
              </div>
              <div className="text-[10px] font-mono text-slate-400">
                {new Date(log.timestamp).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CREATE ADMIN USER MODAL */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-orange-600" />
                <h3 className="text-lg font-extrabold text-[#0F172A]">Create Administrator Account</h3>
              </div>
              <button onClick={() => setCreateModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <AdminFormField label="Full Name" required>
                <AdminInput
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Ramesh Kumar"
                  required
                />
              </AdminFormField>

              <AdminFormField label="Email Address" required>
                <AdminInput
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. ramesh@nextpowersystem.com"
                  required
                />
              </AdminFormField>

              <AdminFormField label="Initial Password" required>
                <div className="relative">
                  <input
                    type={showCreatePassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="At least 8 characters"
                    className="w-full pl-3.5 pr-10 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCreatePassword(!showCreatePassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    {showCreatePassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </AdminFormField>

              <AdminFormField label="Confirm Password" required>
                <div className="relative">
                  <input
                    type={showCreateConfirm ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="Re-enter password"
                    className="w-full pl-3.5 pr-10 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCreateConfirm(!showCreateConfirm)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    {showCreateConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </AdminFormField>

              <AdminFormField label="Assigned Access Control Role" required>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as AdminRole })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-orange-500"
                >
                  <option value="SUPER_ADMIN">SUPER_ADMIN — Full system access across all modules & users</option>
                  <option value="CONTENT_MANAGER">CONTENT_MANAGER — Manage business content, services & SEO</option>
                  <option value="ENQUIRY_MANAGER">ENQUIRY_MANAGER — Manage client enquiries & notes only</option>
                  <option value="MEDIA_MANAGER">MEDIA_MANAGER — Manage Media Library & gallery media</option>
                </select>
              </AdminFormField>

              <AdminFormField label="Account Status" required>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as "active" | "inactive" })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-orange-500"
                >
                  <option value="active">Active (Granted CMS Access)</option>
                  <option value="inactive">Inactive (Access Blocked)</option>
                </select>
              </AdminFormField>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <Button type="button" onClick={() => setCreateModalOpen(false)} variant="outline" size="sm">
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting} variant="primary" size="sm">
                  {submitting ? "Creating..." : "Create Account"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT USER ROLE MODAL */}
      {editUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-orange-600" />
                <h3 className="text-lg font-extrabold text-[#0F172A]">Edit Account Role & Status</h3>
              </div>
              <button onClick={() => setEditUser(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <AdminFormField label="Full Name" required>
                <AdminInput
                  value={editUser.name}
                  onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
                  required
                />
              </AdminFormField>

              <AdminFormField label="Email Address" required>
                <AdminInput
                  type="email"
                  value={editUser.email}
                  onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
                  required
                />
              </AdminFormField>

              <AdminFormField label="Role Assignment" required>
                <select
                  value={editUser.role}
                  onChange={(e) => setEditUser({ ...editUser, role: e.target.value as AdminRole })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-orange-500"
                >
                  <option value="SUPER_ADMIN">SUPER_ADMIN — Full system access across all modules & users</option>
                  <option value="CONTENT_MANAGER">CONTENT_MANAGER — Manage business content, services & SEO</option>
                  <option value="ENQUIRY_MANAGER">ENQUIRY_MANAGER — Manage client enquiries & notes only</option>
                  <option value="MEDIA_MANAGER">MEDIA_MANAGER — Manage Media Library & gallery media</option>
                </select>
              </AdminFormField>

              <AdminFormField label="Account Status" required>
                <select
                  value={editUser.status}
                  onChange={(e) => setEditUser({ ...editUser, status: e.target.value as "active" | "inactive" })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-orange-500"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </AdminFormField>

              {/* CHANGE / RESET PASSWORD IN EDIT USER MODAL */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
                  <Lock className="w-3.5 h-3.5 text-orange-600" />
                  <span>Change / Reset Account Password (Optional)</span>
                </div>
                <p className="text-[11px] text-slate-500">
                  Leave blank to keep current password. Enter a new password to reset or update this administrator&apos;s password.
                </p>

                <AdminFormField label="New Password">
                  <div className="relative">
                    <input
                      type={showEditPassword ? "text" : "password"}
                      value={editPassword}
                      onChange={(e) => setEditPassword(e.target.value)}
                      placeholder="Leave blank to keep existing"
                      className="w-full pl-3.5 pr-10 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowEditPassword(!showEditPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showEditPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </AdminFormField>

                <AdminFormField label="Confirm New Password">
                  <div className="relative">
                    <input
                      type={showEditConfirmPassword ? "text" : "password"}
                      value={editConfirmPassword}
                      onChange={(e) => setEditConfirmPassword(e.target.value)}
                      placeholder="Re-enter new password to confirm"
                      className="w-full pl-3.5 pr-10 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowEditConfirmPassword(!showEditConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showEditConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </AdminFormField>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <Button type="button" onClick={() => setEditUser(null)} variant="outline" size="sm">
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting} variant="primary" size="sm">
                  {submitting ? "Saving..." : "Save Account"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
