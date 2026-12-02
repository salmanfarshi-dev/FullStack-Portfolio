import { useCallback, useEffect, useState } from "react";
import {
  FiSave, FiRefreshCw, FiSearch, FiGlobe, FiImage, FiTwitter,
  FiShield, FiCheckCircle, FiAlertCircle, FiEye,
} from "react-icons/fi";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1").replace(/\/+$/, "");
const request = async (path, options = {}) => {
  const response = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    ...options,
    headers: { ...(options.headers || {}), ...(options.body ? { "Content-Type": "application/json" } : {}) },
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success === false) throw new Error(result.message || `Request failed (${response.status})`);
  return result;
};

const DEFAULT_SEO = {
  siteTitle: "Salman Farshi | MERN Stack Developer",
  metaDescription: "",
  metaKeywords: [],
  author: "Salman Farshi",
  canonicalUrl: "",
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
  ogType: "website",
  twitterCard: "summary_large_image",
  twitterHandle: "",
  favicon: "",
  robotsIndex: true,
  robotsFollow: true,
  isVisible: true,
};

const inputClass = "w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10";
const Field = ({ label, hint, children }) => <label className="block min-w-0"><span className="mb-2 block text-sm font-semibold">{label}</span>{children}{hint && <span className="mt-1.5 block text-xs leading-5 text-[var(--color-muted)]">{hint}</span>}</label>;
const Toggle = ({ title, description, checked, onChange }) => <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[var(--color-border)] p-4"><span><span className="block text-sm font-semibold">{title}</span><span className="mt-1 block text-xs text-[var(--color-muted)]">{description}</span></span><input type="checkbox" className="h-5 w-5 accent-[var(--color-primary)]" checked={checked} onChange={(e) => onChange(e.target.checked)} /></label>;

export default function SEO() {
  const [form, setForm] = useState(DEFAULT_SEO);
  const [seoId, setSeoId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [keywordInput, setKeywordInput] = useState("");

  const loadSEO = useCallback(async () => {
    setLoading(true); setError(""); setNotice("");
    try {
      const result = await request("/seo/admin");
      setForm({ ...DEFAULT_SEO, ...(result.seo || {}) });
      setSeoId(result.seo?._id || "");
    } catch (err) {
      setError(err.message || "Could not load SEO settings.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { loadSEO(); }, [loadSEO]);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const addKeyword = () => {
    const value = keywordInput.trim();
    if (!value || form.metaKeywords.some((item) => item.toLowerCase() === value.toLowerCase())) return;
    update("metaKeywords", [...form.metaKeywords, value]);
    setKeywordInput("");
  };

  const save = async (event) => {
    event.preventDefault(); setSaving(true); setError(""); setNotice("");
    const payload = { ...form };
    ["_id", "__v", "createdAt", "updatedAt"].forEach((key) => delete payload[key]);
    try {
      const result = await request(seoId ? `/seo/${seoId}` : "/seo/", {
        method: seoId ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });
      setForm({ ...DEFAULT_SEO, ...(result.seo || payload) });
      setSeoId(result.seo?._id || seoId);
      setNotice(result.message || "SEO settings saved.");
    } catch (err) { setError(err.message || "Could not save SEO settings."); }
    finally { setSaving(false); }
  };

  return <div className="space-y-7">
    <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">Search visibility</p><h1 className="font-heading text-2xl font-bold sm:text-3xl">SEO Settings</h1><p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)]">Manage search snippets, social sharing previews, canonical URL and crawler visibility.</p></div>
      <button type="button" onClick={loadSEO} disabled={loading || saving} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-semibold disabled:opacity-50"><FiRefreshCw className={loading ? "animate-spin" : ""}/> Refresh</button>
    </header>
    {error && <div role="alert" className="flex gap-2 rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-500"><FiAlertCircle className="shrink-0"/>{error}</div>}
    {notice && <div role="status" className="flex gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-sm text-emerald-500"><FiCheckCircle className="shrink-0"/>{notice}</div>}
    {loading ? <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-[var(--color-muted)]"><FiRefreshCw className="animate-spin"/> Loading SEO settings…</div> : <form onSubmit={save} className="space-y-6">
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]"><FiSearch size={19}/></span><div><h2 className="font-heading text-lg font-bold">Search engine metadata</h2><p className="text-xs text-[var(--color-muted)]">The title and description shown in search results.</p></div></div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2"><Field label="Site title" hint={`${form.siteTitle.length}/100 characters`}><input className={inputClass} maxLength={100} required value={form.siteTitle} onChange={(e)=>update("siteTitle",e.target.value)} placeholder="Salman Farshi | MERN Stack Developer"/></Field></div>
          <div className="md:col-span-2"><Field label="Meta description" hint={`${form.metaDescription.length}/320 characters. Keep it clear and descriptive.`}><textarea className={`${inputClass} min-h-28 resize-y`} maxLength={320} required value={form.metaDescription} onChange={(e)=>update("metaDescription",e.target.value)} placeholder="Describe your portfolio in a concise sentence…"/></Field></div>
          <Field label="Author"><input className={inputClass} maxLength={100} value={form.author} onChange={(e)=>update("author",e.target.value)}/></Field>
          <Field label="Canonical URL" hint="Use your preferred public portfolio URL."><input className={inputClass} type="url" value={form.canonicalUrl} onChange={(e)=>update("canonicalUrl",e.target.value)} placeholder="https://your-domain.com/"/></Field>
          <div className="md:col-span-2"><Field label="Meta keywords" hint="Add one keyword at a time. Keywords are optional and have limited SEO impact."><div className="flex gap-2"><input className={inputClass} value={keywordInput} onChange={(e)=>setKeywordInput(e.target.value)} onKeyDown={(e)=>{if(e.key==="Enter"){e.preventDefault();addKeyword();}}} placeholder="MERN Stack Developer"/><button type="button" onClick={addKeyword} className="rounded-xl bg-[var(--color-primary)] px-4 text-sm font-semibold text-white">Add</button></div><div className="mt-3 flex flex-wrap gap-2">{form.metaKeywords.map((word,index)=><button type="button" key={`${word}-${index}`} onClick={()=>update("metaKeywords",form.metaKeywords.filter((_,i)=>i!==index))} className="rounded-full border border-[var(--color-border)] px-3 py-1.5 text-xs hover:border-red-400 hover:text-red-500">{word} ×</button>)}</div></Field></div>
        </div>
      </section>
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]"><FiImage size={19}/></span><div><h2 className="font-heading text-lg font-bold">Social sharing preview</h2><p className="text-xs text-[var(--color-muted)]">Open Graph and Twitter card information.</p></div></div>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Social title"><input className={inputClass} maxLength={100} value={form.ogTitle} onChange={(e)=>update("ogTitle",e.target.value)} placeholder="Defaults to site title"/></Field>
          <Field label="Open Graph type"><select className={inputClass} value={form.ogType} onChange={(e)=>update("ogType",e.target.value)}><option value="website">Website</option><option value="article">Article</option><option value="profile">Profile</option></select></Field>
          <div className="md:col-span-2"><Field label="Social description"><textarea className={`${inputClass} min-h-24`} maxLength={320} value={form.ogDescription} onChange={(e)=>update("ogDescription",e.target.value)} placeholder="Defaults to meta description"/></Field></div>
          <Field label="Social image URL"><input className={inputClass} type="url" value={form.ogImage} onChange={(e)=>update("ogImage",e.target.value)} placeholder="https://…/og-image.png"/></Field>
          <Field label="Favicon URL"><input className={inputClass} type="url" value={form.favicon} onChange={(e)=>update("favicon",e.target.value)} placeholder="https://…/favicon.png"/></Field>
          <Field label="Twitter card"><select className={inputClass} value={form.twitterCard} onChange={(e)=>update("twitterCard",e.target.value)}><option value="summary_large_image">Large image</option><option value="summary">Summary</option></select></Field>
          <Field label="Twitter handle" hint="Include @ if applicable."><div className="relative"><FiTwitter className="absolute left-3 top-3.5 text-[var(--color-muted)]"/><input className={`${inputClass} pl-10`} value={form.twitterHandle} onChange={(e)=>update("twitterHandle",e.target.value)} placeholder="@username"/></div></Field>
        </div>
        {(form.ogImage || form.ogTitle || form.siteTitle) && <div className="mt-6 max-w-xl overflow-hidden rounded-xl border border-[var(--color-border)]"><div className="flex aspect-[1.91/1] items-center justify-center bg-[var(--color-background)]">{form.ogImage ? <img src={form.ogImage} alt="Social preview" className="h-full w-full object-cover" onError={(e)=>{e.currentTarget.style.display="none";}}/> : <FiImage size={32} className="text-[var(--color-muted)]"/>}</div><div className="p-4"><p className="text-xs uppercase text-[var(--color-muted)]">{form.canonicalUrl || "Your website"}</p><p className="mt-1 font-semibold">{form.ogTitle || form.siteTitle}</p><p className="mt-1 line-clamp-2 text-xs text-[var(--color-muted)]">{form.ogDescription || form.metaDescription || "Your social sharing description will appear here."}</p></div></div>}
      </section>
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]"><FiShield size={19}/></span><div><h2 className="font-heading text-lg font-bold">Crawler & visibility controls</h2><p className="text-xs text-[var(--color-muted)]">Choose whether search engines can index and follow links.</p></div></div>
        <div className="grid gap-3 md:grid-cols-2">
          <Toggle title="Allow indexing" description="Let search engines include your pages in results." checked={form.robotsIndex} onChange={(v)=>update("robotsIndex",v)}/>
          <Toggle title="Follow links" description="Allow crawlers to follow links on your pages." checked={form.robotsFollow} onChange={(v)=>update("robotsFollow",v)}/>
          <div className="md:col-span-2"><Toggle title="Publish SEO metadata" description="When disabled, the public SEO endpoint will not return this configuration." checked={form.isVisible} onChange={(v)=>update("isVisible",v)}/></div>
        </div>
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-[var(--color-background)] p-4 text-xs leading-5 text-[var(--color-muted)]"><FiEye className="mt-0.5 shrink-0"/>Changes are saved to the database. Public metadata is applied by the portfolio's SEO manager when the site is loaded.</div>
      </section>
      <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row"><button type="button" onClick={loadSEO} disabled={saving} className="rounded-xl border border-[var(--color-border)] px-5 py-3 text-sm font-semibold">Discard changes</button><button type="submit" disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"><FiSave/>{saving ? "Saving…" : "Save SEO settings"}</button></div>
    </form>}
  </div>;
}
