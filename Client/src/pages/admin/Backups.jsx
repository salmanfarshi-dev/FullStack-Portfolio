import { useCallback, useEffect, useState } from "react";
import {
  FiArchive, FiDownload, FiRefreshCw, FiTrash2, FiAlertCircle,
  FiCheckCircle, FiHardDrive, FiFileText, FiClock, FiShield,
} from "react-icons/fi";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1").replace(/\/+$/, "");
const TYPES = [
  { value: "full", label: "Full backup", description: "All supported portfolio collections and admin records." },
  { value: "projects", label: "Projects only", description: "All project records." },
  { value: "contacts", label: "Contact messages", description: "Contact submissions without IP addresses or user agents." },
  { value: "newsletter", label: "Newsletter subscribers", description: "Newsletter subscription records." },
];
const formatBytes = (bytes = 0) => {
  const value = Number(bytes) || 0;
  if (!value) return "—";
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
  return `${(value / (1024 * 1024)).toFixed(2)} MB`;
};
const formatDate = (value) => value ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)) : "—";

export default function Backups() {
  const [type, setType] = useState("full");
  const [history, setHistory] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [deleting, setDeleting] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadHistory = useCallback(async (page = 1) => {
    setLoading(true); setError("");
    try {
      const response = await fetch(`${API_URL}/backups/history?page=${page}&limit=10`, { credentials: "include", headers: { Accept: "application/json" } });
      const result = await response.json();
      if (!response.ok || result.success === false) throw new Error(result.message || "Could not load backup history.");
      setHistory(result.backups || []);
      setPagination(result.pagination || { page, total: (result.backups || []).length, totalPages: 1 });
    } catch (err) { setError(err.message || "Could not load backup history."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadHistory(1); }, [loadHistory]);

  const createBackup = async () => {
    setDownloading(true); setError(""); setNotice("");
    try {
      const response = await fetch(`${API_URL}/backups/export?type=${encodeURIComponent(type)}`, { credentials: "include", headers: { Accept: "application/json" } });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || "Backup export failed.");
      }
      const blob = await response.blob();
      const disposition = response.headers.get("content-disposition") || "";
      const match = disposition.match(/filename="?([^";]+)"?/i);
      const fileName = match?.[1] || `salman-farshi-${type}-backup-${Date.now()}.json`;
      const objectUrl = window.URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl; anchor.download = fileName;
      document.body.appendChild(anchor); anchor.click(); anchor.remove();
      window.URL.revokeObjectURL(objectUrl);
      setNotice(`Backup downloaded successfully (${formatBytes(blob.size)}).`);
      await loadHistory(1);
    } catch (err) { setError(err.message || "Could not create backup."); }
    finally { setDownloading(false); }
  };

  const removeHistory = async (backup) => {
    if (!window.confirm(`Delete the history entry for "${backup.fileName}"? This only deletes the history record; it cannot delete a downloaded file from your device.`)) return;
    setDeleting(backup._id); setError(""); setNotice("");
    try {
      const response = await fetch(`${API_URL}/backups/history/${backup._id}`, { method: "DELETE", credentials: "include" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) throw new Error(result.message || "Could not delete backup history.");
      setNotice(result.message || "Backup history entry deleted.");
      await loadHistory(pagination.page);
    } catch (err) { setError(err.message || "Could not delete backup history."); }
    finally { setDeleting(""); }
  };

  const fullCount = history.filter((item) => item.type === "full").length;

  return <div className="space-y-7">
    <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">Data protection</p><h1 className="font-heading text-2xl font-bold sm:text-3xl">Backups</h1><p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)]">Export your portfolio data as JSON and review previous backup exports.</p></div>
      <button type="button" onClick={()=>loadHistory(pagination.page)} disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-semibold disabled:opacity-50"><FiRefreshCw className={loading ? "animate-spin" : ""}/> Refresh history</button>
    </header>

    {error && <div role="alert" className="flex gap-2 rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-500"><FiAlertCircle className="shrink-0"/>{error}</div>}
    {notice && <div role="status" className="flex gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-sm text-emerald-500"><FiCheckCircle className="shrink-0"/>{notice}</div>}

    <section className="grid gap-4 sm:grid-cols-3">
      {[{label:"Backup records",value:pagination.total,icon:FiArchive},{label:"Full exports",value:fullCount,icon:FiHardDrive},{label:"Latest export",value:history[0] ? formatDate(history[0].createdAt) : "No exports yet",icon:FiClock}].map(({label,value,icon:Icon})=><div key={label} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]"><Icon size={19}/></div><p className="mt-4 text-xs text-[var(--color-muted)]">{label}</p><p className="mt-1 break-words font-heading text-xl font-bold">{value}</p></div>)}
    </section>

    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6">
      <div className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]"><FiArchive size={21}/></span><div><h2 className="font-heading text-lg font-bold">Create a new backup</h2><p className="mt-1 text-sm text-[var(--color-muted)]">Choose which data to export. A JSON file will be downloaded to your device.</p></div></div>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {TYPES.map((item)=><button key={item.value} type="button" onClick={()=>setType(item.value)} className={`rounded-xl border p-4 text-left transition ${type===item.value ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5 ring-1 ring-[var(--color-primary)]/30" : "border-[var(--color-border)] hover:border-[var(--color-primary)]/50"}`}><span className="flex items-center justify-between gap-3"><span className="text-sm font-bold">{item.label}</span><span className={`h-4 w-4 rounded-full border-2 ${type===item.value ? "border-[var(--color-primary)] bg-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20" : "border-[var(--color-muted)]"}`}/></span><span className="mt-2 block text-xs leading-5 text-[var(--color-muted)]">{item.description}</span></button>)}
      </div>
      <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-xl bg-[var(--color-background)] p-4 sm:flex-row sm:items-center"><div><p className="text-sm font-semibold">Ready to export?</p><p className="mt-1 text-xs text-[var(--color-muted)]">Your file is generated from the current database contents.</p></div><button type="button" onClick={createBackup} disabled={downloading} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"><FiDownload className={downloading ? "animate-bounce" : ""}/>{downloading ? "Preparing backup…" : "Export JSON backup"}</button></div>
    </section>

    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-heading text-lg font-bold">Backup history</h2><p className="mt-1 text-xs text-[var(--color-muted)]">Previous exports recorded by the server.</p></div><span className="rounded-full bg-[var(--color-background)] px-3 py-1.5 text-xs font-semibold text-[var(--color-muted)]">{pagination.total} records</span></div>
      {loading ? <div className="flex min-h-40 items-center justify-center gap-2 text-sm text-[var(--color-muted)]"><FiRefreshCw className="animate-spin"/> Loading backup history…</div> : history.length ? <div className="mt-5 space-y-3">
        {history.map((backup)=><article key={backup._id} className="flex flex-col gap-3 rounded-xl border border-[var(--color-border)] p-4 sm:flex-row sm:items-center"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]"><FiFileText size={19}/></div><div className="min-w-0 flex-1"><p className="break-all text-sm font-semibold">{backup.fileName}</p><div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[var(--color-muted)]"><span className="capitalize">{backup.type} backup</span><span>{formatDate(backup.createdAt)}</span><span>{Number(backup.recordCount)||0} records</span><span>{formatBytes(backup.fileSize)}</span><span>By {backup.admin?.name || "Admin"}</span></div></div><div className="flex items-center justify-between gap-3 sm:justify-end"><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold capitalize text-emerald-500">{backup.status || "completed"}</span><button type="button" onClick={()=>removeHistory(backup)} disabled={deleting===backup._id} title="Delete history record" aria-label={`Delete ${backup.fileName} history`} className="rounded-lg border border-[var(--color-border)] p-2 text-[var(--color-muted)] transition hover:border-red-500/40 hover:text-red-500 disabled:opacity-50"><FiTrash2 size={16}/></button></div></article>)}
      </div> : <div className="flex min-h-44 flex-col items-center justify-center text-center"><FiArchive size={28} className="text-[var(--color-muted)]"/><p className="mt-3 text-sm font-semibold">No backup history yet</p><p className="mt-1 text-xs text-[var(--color-muted)]">Create your first export to see it listed here.</p></div>}
      {pagination.totalPages > 1 && <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-4"><p className="text-xs text-[var(--color-muted)]">Page {pagination.page} of {pagination.totalPages}</p><div className="flex gap-2"><button type="button" onClick={()=>loadHistory(Math.max(1,pagination.page-1))} disabled={pagination.page<=1||loading} className="rounded-lg border border-[var(--color-border)] px-3 py-2 text-xs font-semibold disabled:opacity-40">Previous</button><button type="button" onClick={()=>loadHistory(Math.min(pagination.totalPages,pagination.page+1))} disabled={pagination.page>=pagination.totalPages||loading} className="rounded-lg border border-[var(--color-border)] px-3 py-2 text-xs font-semibold disabled:opacity-40">Next</button></div></div>}
    </section>

    <aside className="flex items-start gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/5 p-4"><FiShield className="mt-0.5 shrink-0 text-amber-600"/><div><p className="text-sm font-semibold text-amber-700 dark:text-amber-400">Important backup limitations</p><p className="mt-1 text-xs leading-5 text-[var(--color-muted)]">This feature currently exports JSON files and stores export history only. It does not store the downloaded file on the server and does not provide a restore/import function. Keep downloaded backups in a secure location. Deleting a history entry does not delete a file already downloaded to your computer.</p></div></aside>
  </div>;
}
