"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CheckCheck,
  Check,
  Zap,
  Clock,
  ExternalLink,
  ShieldAlert,
} from "lucide-react";
import {
  useNotifications,
  useMarkNotificationRead,
  useMarkAllNotificationsRead,
} from "@/hooks/use-notifications-data";
import { formatDateTime, cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useToast } from "@/components/ui/toast";

export default function NotificationsPage() {
  const { toast } = useToast();
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const notifQuery = useNotifications(100);
  const markReadMutation = useMarkNotificationRead();
  const markAllReadMutation = useMarkAllNotificationsRead();

  const notifications = notifQuery.data ?? [];
  const filteredNotifications =
    filter === "unread"
      ? notifications.filter((n) => !n.readStatus)
      : notifications;

  const unreadCount = notifications.filter((n) => !n.readStatus).length;

  const handleMarkRead = async (id: number) => {
    try {
      await markReadMutation.mutateAsync(id);
    } catch {
      toast("error", "Error", "Could not mark notification as read.");
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllReadMutation.mutateAsync();
      toast("success", "Updated", "All notifications marked as read.");
    } catch {
      toast("error", "Error", "Could not update notifications.");
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 space-y-6 bg-void font-mono select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-border-subtle pb-5 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-emerald" />
            <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
              Workstation Notification Center
            </h1>
          </div>
          <p className="mt-1 text-xs text-text-secondary font-sans">
            Real-time execution fills, webhook triggers, and simulated portfolio alerts.
          </p>
        </div>

        {unreadCount > 0 && (
          <Button
            size="sm"
            variant="secondary"
            loading={markAllReadMutation.isPending}
            onClick={handleMarkAllRead}
          >
            <CheckCheck className="h-4 w-4 mr-1 text-emerald" />
            <span>Mark All as Read ({unreadCount})</span>
          </Button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 text-xs">
        <button
          onClick={() => setFilter("all")}
          className={cn(
            "rounded-md px-3 py-1 font-bold transition-colors cursor-pointer",
            filter === "all"
              ? "bg-surface-elevated text-emerald border border-border-strong"
              : "border border-border-subtle bg-surface text-text-muted hover:text-text-primary"
          )}
        >
          All Feed ({notifications.length})
        </button>

        <button
          onClick={() => setFilter("unread")}
          className={cn(
            "rounded-md px-3 py-1 font-bold transition-colors cursor-pointer",
            filter === "unread"
              ? "bg-surface-elevated text-emerald border border-border-strong"
              : "border border-border-subtle bg-surface text-text-muted hover:text-text-primary"
          )}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* Notifications Feed */}
      <Card className="border-border-subtle bg-surface p-0 overflow-hidden">
        {notifQuery.isLoading ? (
          <div className="py-20 flex justify-center">
            <Spinner size="lg" label="PARSING SYSTEM NOTIFICATION STREAM..." />
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="py-16 text-center text-xs text-text-muted space-y-2">
            <p>
              {filter === "unread"
                ? "All notifications have been reviewed."
                : "Your notification inbox is clean."}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border-subtle/40 text-xs">
            {filteredNotifications.map((notif) => (
              <li
                key={notif.id}
                className={cn(
                  "p-4 transition-colors flex items-start justify-between gap-4",
                  !notif.readStatus
                    ? "bg-emerald/5 hover:bg-emerald/10 border-l-2 border-l-emerald"
                    : "hover:bg-surface-elevated/40"
                )}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg shrink-0 mt-0.5",
                      !notif.readStatus
                        ? "border border-emerald/40 bg-emerald/15 text-emerald"
                        : "border border-border-subtle bg-surface-elevated text-text-muted"
                    )}
                  >
                    <Zap className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-text-primary text-xs">
                        {notif.title}
                      </span>
                      {notif.symbol && (
                        <Link
                          href={`/terminal/${notif.symbol}`}
                          className="rounded bg-surface-elevated px-1.5 py-0.2 text-[10px] text-emerald hover:underline"
                        >
                          {notif.symbol}
                        </Link>
                      )}
                      {!notif.readStatus && (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald shrink-0" />
                      )}
                    </div>

                    <p className="text-xs text-text-secondary leading-relaxed font-sans">
                      {notif.message}
                    </p>

                    <p className="text-[10px] text-text-muted flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{formatDateTime(notif.createdAt)}</span>
                    </p>
                  </div>
                </div>

                {!notif.readStatus && (
                  <button
                    onClick={() => handleMarkRead(notif.id)}
                    className="rounded p-1 text-text-muted hover:text-emerald transition-colors shrink-0 cursor-pointer"
                    title="Mark as Read"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

