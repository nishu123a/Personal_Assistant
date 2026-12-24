"use client";

import React, { useState, useRef, type FormEvent, type ChangeEvent } from "react";
import {
  User,
  Shield,
  KeyRound,
  Camera,
  Trash2,
  CheckCircle2,
  Lock,
  Mail,
  Calendar,
  Cpu,
} from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { authApi } from "@/services";
import { formatDateTime } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { AxiosError } from "axios";

export default function ProfilePage() {
  const { toast } = useToast();
  const { user, setUser } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [nameLoading, setNameLoading] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const handleUpdateName = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || fullName.trim().length < 2) {
      toast("error", "Invalid Name", "Full name must be at least 2 characters.");
      return;
    }

    setNameLoading(true);
    try {
      const updated = await authApi.updateProfile({ fullName: fullName.trim() });
      setUser(updated);
      toast("success", "Profile Saved", "Display name updated successfully.");
    } catch {
      toast("error", "Update Failed", "Could not save profile name.");
    } finally {
      setNameLoading(false);
    }
  };

  const handleAvatarUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast("error", "Invalid File", "Please select a PNG, JPG, or WebP image.");
      return;
    }

    setAvatarLoading(true);
    try {
      const updated = await authApi.uploadAvatar(file);
      setUser(updated);
      toast("success", "Avatar Updated", "New workstation avatar saved.");
    } catch {
      toast("error", "Upload Failed", "Could not upload avatar image.");
    } finally {
      setAvatarLoading(false);
    }
  };

  const handleDeleteAvatar = async () => {
    setAvatarLoading(true);
    try {
      const updated = await authApi.deleteAvatar();
      setUser(updated);
      toast("info", "Avatar Removed", "Avatar reset to default initial.");
    } catch {
      toast("error", "Delete Failed", "Could not remove avatar.");
    } finally {
      setAvatarLoading(false);
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      toast("error", "Current Password Required", "Enter your existing password.");
      return;
    }
    if (!newPassword || newPassword.length < 8) {
      toast("error", "Password Too Short", "New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast("error", "Mismatch", "New password and confirmation do not match.");
      return;
    }

    setPasswordLoading(true);
    try {
      await authApi.changePassword({ currentPassword, newPassword });
      toast("success", "Security Updated", "Your password has been changed.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      toast(
        "error",
        "Password Change Rejected",
        error.response?.data?.message || "Current password incorrect or rejected."
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 space-y-6 bg-void font-mono select-none">
      {/* Header */}
      <div className="border-b border-border-subtle pb-5">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-emerald" />
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Workstation Security & Profile
          </h1>
        </div>
        <p className="mt-1 text-xs text-text-secondary font-sans">
          Manage trader identity, avatar assets, credentials, and telemetry tokens.
        </p>
      </div>

      {/* Profile & Avatar Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Avatar & Account Badge */}
        <Card className="p-6 border-border-subtle bg-surface flex flex-col items-center text-center space-y-4">
          <div className="relative group">
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                className="h-24 w-24 rounded-full border-2 border-emerald object-cover"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-emerald/50 bg-emerald/10 font-mono text-3xl font-bold text-emerald shadow-[0_0_20px_rgba(0,245,155,0.2)]">
                {user?.fullName?.charAt(0).toUpperCase() || "T"}
              </div>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 rounded-full border border-border-strong bg-surface-elevated p-2 text-text-secondary hover:text-emerald hover:border-emerald transition-colors shadow cursor-pointer"
              title="Upload Avatar"
            >
              <Camera className="h-4 w-4" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarUpload}
            />
          </div>

          <div>
            <h2 className="text-base font-bold text-text-primary">{user?.fullName}</h2>
            <p className="text-xs text-text-muted font-sans">{user?.email}</p>
          </div>

          <div className="w-full pt-3 border-t border-border-subtle space-y-2 text-xs">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-text-muted">Account Tier:</span>
              <span className="text-emerald font-bold">PAPER PRO</span>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-text-muted">Starting Vault:</span>
              <span className="text-text-primary font-bold">₹10,00,000</span>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-text-muted">Member Since:</span>
              <span className="text-text-secondary">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString("en-IN") : "2026"}
              </span>
            </div>
          </div>

          {user?.avatarUrl && (
            <Button
              size="xs"
              variant="outline"
              loading={avatarLoading}
              onClick={handleDeleteAvatar}
              className="w-full text-crimson"
            >
              <Trash2 className="h-3 w-3 mr-1" />
              <span>Remove Photo</span>
            </Button>
          )}
        </Card>

        {/* Right 2 Columns: Edit Name & Change Password */}
        <div className="md:col-span-2 space-y-6">
          {/* Form 1: Identity Update */}
          <Card className="p-5 border-border-subtle bg-surface">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-sm font-bold uppercase tracking-wide">
                Trader Identity Details
              </CardTitle>
              <CardDescription>Update your public workstation display name.</CardDescription>
            </CardHeader>

            <form onSubmit={handleUpdateName} className="space-y-4">
              <Input
                id="fullName"
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />

              <Input
                id="email"
                label="Email Address (Permanent)"
                value={user?.email || ""}
                disabled
                hint="Your email address serves as your unique primary authentication key."
              />

              <Button
                type="submit"
                size="sm"
                variant="primary"
                loading={nameLoading}
                className="text-xs"
              >
                Save Name
              </Button>
            </form>
          </Card>

          {/* Form 2: Change Password */}
          <Card className="p-5 border-border-subtle bg-surface">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-sm font-bold uppercase tracking-wide flex items-center gap-1.5">
                <KeyRound className="h-4 w-4 text-amber" />
                <span>Change Workstation Password</span>
              </CardTitle>
              <CardDescription>Update your secure session authentication credentials.</CardDescription>
            </CardHeader>

            <form onSubmit={handleChangePassword} className="space-y-4">
              <Input
                id="currentPassword"
                label="Current Password"
                type="password"
                placeholder="••••••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  id="newPassword"
                  label="New Password"
                  type="password"
                  placeholder="Min. 8 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <Input
                  id="confirmPassword"
                  label="Confirm New Password"
                  type="password"
                  placeholder="Repeat new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <Button
                type="submit"
                size="sm"
                variant="amber"
                loading={passwordLoading}
                className="text-xs"
              >
                Update Password
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}

