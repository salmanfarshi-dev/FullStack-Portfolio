import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiFolder,
  FiMail,
  FiEye,
  FiUsers,
  FiActivity,
  FiPlus,
  FiExternalLink,
  FiClock,
  FiRefreshCw,
  FiArrowUpRight,
  FiMessageSquare,
  FiAlertCircle,
  FiCheckCircle,
} from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1"
).replace(/\/+$/, "");

const formatNumber = (value) =>
  value === null || value === undefined
    ? "—"
    : new Intl.NumberFormat("en-US").format(Number(value) || 0);

const formatDate = (value) => {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
};

const getStatusStyle = (status) => {
  const styles = {
    new: "bg-blue-500/10 text-blue-500",
    read: "bg-amber-500/10 text-amber-500",
    replied: "bg-emerald-500/10 text-emerald-500",
    archived: "bg-gray-500/10 text-gray-500",
    success: "bg-emerald-500/10 text-emerald-500",
    failed: "bg-red-500/10 text-red-500",
    warning: "bg-amber-500/10 text-amber-500",
  };

  return styles[status] || "bg-gray-500/10 text-gray-500";
};

const Dashboard = () => {
  const { admin } = useAuth();

  const [data, setData] = useState({
    analytics: null,
    contacts: null,
    newsletter: null,
    activities: null,
    notifications: null,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errors, setErrors] = useState([]);

  const fetchDashboard = useCallback(async (showLoader = false) => {
    if (showLoader) setLoading(true);
    else setRefreshing(true);

    const endpoints = [
      { key: "analytics", url: `${API_URL}/analytics/overview?days=7` },
      { key: "contacts", url: `${API_URL}/contact/admin?limit=5` },
      { key: "newsletter", url: `${API_URL}/newsletter/admin?status=subscribed&limit=1` },
      { key: "activities", url: `${API_URL}/activity-logs/summary?days=7` },
      { key: "notifications", url: `${API_URL}/notifications?limit=1` },
    ];

    const results = await Promise.allSettled(endpoints.map(async (endpoint) => {
      const response = await fetch(endpoint.url, {
        method: "GET",
        credentials: "include",
        headers: { Accept: "application/json" },
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) {
        throw new Error(result.message || `Request failed (${response.status})`);
      }
      return { key: endpoint.key, result };
    }));

    const nextErrors = [];
    const updates = {};
    results.forEach((item, index) => {
      const endpoint = endpoints[index];
      if (item.status === "fulfilled") updates[item.value.key] = item.value.result;
      else nextErrors.push({
        key: endpoint.key,
        message: item.reason?.message || "Unable to load data.",
      });
    });

    setData((current) => ({ ...current, ...updates }));
    setErrors(nextErrors);
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    fetchDashboard(true);
    const interval = window.setInterval(() => fetchDashboard(false), 30000);
    return () => window.clearInterval(interval);
  }, [fetchDashboard]);

  const currentHour = new Date().getHours();

  const greeting =
    currentHour < 12
      ? "Good morning"
      : currentHour < 18
        ? "Good afternoon"
        : "Good evening";

  const currentDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  const overview = data.analytics?.overview;
  const recentMessages = data.contacts?.contacts || [];
  const recentActivities = data.activities?.recentActivity || [];

  const stats = [
    {
      title: "Published Projects",
      value: overview?.totalProjects,
      description: "Projects visible on your portfolio",
      icon: FiFolder,
      link: "/admin/projects",
    },
    {
      title: "Total Messages",
      value: overview?.totalMessages,
      description: "Contact form submissions",
      icon: FiMail,
      link: "/admin/messages",
    },
    {
      title: "Total Page Views",
      value: overview?.totalPageViews,
      description: "All recorded page views",
      icon: FiEye,
      link: "/admin/analytics",
    },
    {
      title: "Subscribers",
      value: data.newsletter?.total,
      description: "Currently subscribed emails",
      icon: FiUsers,
      link: "/admin/newsletter",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Welcome */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-[var(--color-primary)]">
            {currentDate}
          </p>

          <h1 className="font-heading text-2xl font-bold sm:text-3xl">
            {greeting}, {admin?.name?.split(" ")[0] || "Admin"}!
          </h1>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Here's what's happening with your portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fetchDashboard(false)}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--color-primary)] disabled:opacity-50"
          >
            <FiRefreshCw
              className={refreshing ? "animate-spin" : ""}
              size={16}
            />
            Refresh
          </button>

          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            View Portfolio
            <FiExternalLink size={15} />
          </a>
        </div>
      </section>

      {/* API Errors */}
      {errors.length > 0 && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
          <div className="flex items-center gap-2 font-semibold text-amber-600">
            <FiAlertCircle size={18} />
            Some dashboard data could not be loaded
          </div>

          <div className="mt-3 space-y-2">
            {errors.map((error) => (
              <p key={error.key} className="text-xs text-[var(--color-muted)]">
                <span className="font-semibold capitalize">{error.key}:</span>{" "}
                {error.message}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="font-heading text-lg font-bold">Portfolio Overview</h2>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Actual data returned by your backend
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Link
                to={stat.link}
                key={stat.title}
                className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                    <Icon size={21} />
                  </div>

                  <FiArrowUpRight
                    size={18}
                    className="text-[var(--color-muted)] transition group-hover:text-[var(--color-primary)]"
                  />
                </div>

                <p className="mt-5 text-sm font-medium text-[var(--color-muted)]">
                  {stat.title}
                </p>

                <h3 className="mt-1 font-heading text-3xl font-bold">
                  {loading && stat.value === undefined
                    ? "..."
                    : formatNumber(stat.value)}
                </h3>

                <p className="mt-2 text-xs text-[var(--color-muted)]">
                  {stat.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Live Overview */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--color-muted)]">
                Live Visitors
              </p>
              <h3 className="mt-2 font-heading text-3xl font-bold">
                {loading && !overview
                  ? "..."
                  : formatNumber(overview?.liveVisitors)}
              </h3>
              <p className="mt-2 text-xs text-[var(--color-muted)]">
                Active within the last 90 seconds
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
              <FiActivity size={23} />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-emerald-500">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Live visitor tracking
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--color-muted)]">
                Today's Visitors
              </p>
              <h3 className="mt-2 font-heading text-3xl font-bold">
                {loading && !overview
                  ? "..."
                  : formatNumber(overview?.todayVisitors)}
              </h3>
              <p className="mt-2 text-xs text-[var(--color-muted)]">
                Unique tracked visitors today
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
              <FiUsers size={23} />
            </div>
          </div>

          <Link
            to="/admin/analytics"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)]"
          >
            View Analytics <FiArrowUpRight size={14} />
          </Link>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--color-muted)]">Unread Notifications</p>
              <h3 className="mt-2 font-heading text-3xl font-bold">
                {loading && !data.notifications ? "..." : formatNumber(data.notifications?.unreadCount)}
              </h3>
              <p className="mt-2 text-xs text-[var(--color-muted)]">Alerts waiting in your admin inbox</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
              <FiAlertCircle size={23} />
            </div>
          </div>
          <Link to="/admin/notifications" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)]">
            Open Notifications <FiArrowUpRight size={14} />
          </Link>
        </div>
      </section>

      {/* Messages and Quick Actions */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Recent Messages */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 xl:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-heading text-lg font-bold">
                Recent Messages
              </h2>
              <p className="mt-1 text-xs text-[var(--color-muted)]">
                Latest contact form submissions
              </p>
            </div>

            <Link
              to="/admin/messages"
              className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="mt-5">
            {loading && !data.contacts ? (
              <div className="py-12 text-center text-sm text-[var(--color-muted)]">
                Loading messages...
              </div>
            ) : recentMessages.length > 0 ? (
              <div className="divide-y divide-[var(--color-border)]">
                {recentMessages.map((message) => (
                  <div
                    key={message._id}
                    className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                        <FiMessageSquare size={18} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {message.name}
                        </p>
                        <p className="mt-1 truncate text-xs text-[var(--color-muted)]">
                          {message.email}
                        </p>
                        <p className="mt-1 truncate text-xs text-[var(--color-muted)]">
                          {message.subject || message.message}
                        </p>
                        <p className="mt-2 text-[11px] text-[var(--color-muted)]">
                          {formatDate(message.createdAt)}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1 text-[10px] font-semibold capitalize ${getStatusStyle(message.status)}`}
                    >
                      {message.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
                <FiMail size={28} className="text-[var(--color-muted)]" />
                <h3 className="mt-3 text-sm font-semibold">
                  No messages found
                </h3>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  Contact submissions will appear here when received.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <h2 className="font-heading text-lg font-bold">Quick Actions</h2>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Manage your portfolio
          </p>

          <div className="mt-5 space-y-3">
            <Link
              to="/admin/projects"
              className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] p-3 transition hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-hover)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                <FiPlus size={19} />
              </div>
              <div>
                <p className="text-sm font-semibold">Manage Projects</p>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  Add or edit projects
                </p>
              </div>
            </Link>

            <Link
              to="/admin/messages"
              className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] p-3 transition hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-hover)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                <FiMail size={19} />
              </div>
              <div>
                <p className="text-sm font-semibold">Manage Messages</p>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  Read visitor messages
                </p>
              </div>
            </Link>

            <Link
              to="/admin/analytics"
              className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] p-3 transition hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-hover)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                <FiActivity size={19} />
              </div>
              <div>
                <p className="text-sm font-semibold">View Analytics</p>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  Monitor website performance
                </p>
              </div>
            </Link>

            <Link
              to="/admin/newsletter"
              className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] p-3 transition hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-hover)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                <FiUsers size={19} />
              </div>
              <div>
                <p className="text-sm font-semibold">Newsletter</p>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  Manage subscribers
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
              <FiClock size={19} />
            </div>

            <div>
              <h2 className="font-heading text-lg font-bold">
                Recent Activity
              </h2>
              <p className="mt-1 text-xs text-[var(--color-muted)]">
                Actual admin activity from the last 7 days
              </p>
            </div>
          </div>

          <Link
            to="/admin/activity-logs"
            className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
          >
            View activity logs
          </Link>
        </div>

        <div className="mt-5">
          {loading && !data.activities ? (
            <div className="py-10 text-center text-sm text-[var(--color-muted)]">
              Loading activities...
            </div>
          ) : recentActivities.length > 0 ? (
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity._id}
                  className="flex items-start gap-3 border-b border-[var(--color-border)] pb-4 last:border-0 last:pb-0"
                >
                  <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                    {activity.status === "success" ? (
                      <FiCheckCircle size={17} />
                    ) : (
                      <FiActivity size={17} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold">
                        {activity.description || activity.action}
                      </p>

                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-semibold capitalize ${getStatusStyle(activity.status)}`}
                      >
                        {activity.status}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--color-muted)]">
                      <span>{activity.adminName || "System"}</span>
                      <span className="capitalize">{activity.module}</span>
                      <span>{formatDate(activity.createdAt)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-[140px] flex-col items-center justify-center text-center">
              <FiActivity size={27} className="text-[var(--color-muted)]" />
              <p className="mt-3 text-sm font-semibold">No recent activity</p>
              <p className="mt-1 text-xs text-[var(--color-muted)]">
                Recorded admin actions will appear here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--color-muted)]">
        <p>Salman Farshi · Admin Dashboard</p>
        <p>Data is loaded from your backend APIs.</p>
      </div>
    </div>
  );
};

export default Dashboard;
