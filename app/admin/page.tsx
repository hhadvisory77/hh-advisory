"use client";
import { useEffect, useState, useRef } from "react";

type Section = "site" | "hero" | "whyUs" | "services" | "process" | "testimonials" | "faq" | "contact" | "images";

const NAV: { id: Section; label: string; icon: string }[] = [
  { id: "site",         label: "网站设置",    icon: "⚙️" },
  { id: "hero",         label: "Hero 区块",   icon: "🏠" },
  { id: "whyUs",        label: "为何选择我们", icon: "⭐" },
  { id: "services",     label: "服务",        icon: "📋" },
  { id: "process",      label: "流程",        icon: "🔄" },
  { id: "testimonials", label: "客户评价",    icon: "💬" },
  { id: "faq",          label: "常见问题",    icon: "❓" },
  { id: "contact",      label: "联络方式",    icon: "📞" },
  { id: "images",       label: "图片管理",    icon: "🖼️" },
];

// ── tiny shared UI helpers ──────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-xs font-medium text-gray-500 mb-1">{children}</label>;
}
function Input({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-gray-400"
    />
  );
}
function Textarea({ value, onChange, rows = 3 }: { value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      rows={rows}
      className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-gray-400 resize-y"
    />
  );
}
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="mb-4"><Label>{label}</Label>{children}</div>;
}
function SaveBtn({ saving, onClick }: { saving: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={saving}
      className="bg-black text-white text-xs tracking-widest uppercase px-6 py-2.5 hover:bg-gray-800 disabled:opacity-50 transition-colors rounded"
    >
      {saving ? "保存中…" : "保存"}
    </button>
  );
}
function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-semibold text-gray-900 mb-6 pb-3 border-b border-gray-100">{children}</h2>;
}
function AddBtn({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} className="text-xs border border-dashed border-gray-300 text-gray-400 hover:border-gray-500 hover:text-gray-600 px-4 py-2 rounded transition-colors">
      + {label}
    </button>
  );
}
function RemoveBtn({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="text-xs text-red-400 hover:text-red-600 ml-2">✕ 删除</button>
  );
}
function Card({ children }: { children: React.ReactNode }) {
  return <div className="bg-gray-50 border border-gray-100 rounded p-4 mb-4">{children}</div>;
}

// ── main component ──────────────────────────────────────────────────────────

export default function AdminPage() {
  const [authed, setAuthed]     = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [section, setSection]   = useState<Section>("site");
  const [content, setContent]   = useState<Record<string, unknown> | null>(null);
  const [saving, setSaving]     = useState(false);
  const [saved, setSaved]       = useState(false);
  const [images, setImages]     = useState<{ name: string; url: string; size: number }[]>([]);
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied]     = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // check auth on mount
  useEffect(() => {
    fetch("/api/admin/auth").then(r => r.json()).then(d => setAuthed(d.ok));
  }, []);

  // load content once authed
  useEffect(() => {
    if (!authed) return;
    fetch("/api/admin/content").then(r => r.json()).then(setContent);
    loadImages();
  }, [authed]);

  async function login() {
    setLoginErr("");
    const r = await fetch("/api/admin/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const d = await r.json();
    if (d.ok) { setAuthed(true); } else { setLoginErr("密码错误"); }
  }

  async function logout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthed(false);
  }

  async function save() {
    if (!content) return;
    setSaving(true);
    await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(content) });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  async function loadImages() {
    const r = await fetch("/api/admin/images");
    if (r.ok) setImages(await r.json());
  }

  async function uploadImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
    if (r.ok) await loadImages();
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function deleteImage(name: string) {
    if (!confirm(`删除图片 ${name}？`)) return;
    await fetch("/api/admin/images", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }) });
    await loadImages();
  }

  function copyUrl(url: string) {
    navigator.clipboard.writeText(url);
    setCopied(url);
    setTimeout(() => setCopied(null), 1500);
  }

  // deep-update helpers
  function set(path: string, value: unknown) {
    setContent(prev => {
      if (!prev) return prev;
      const next = structuredClone(prev);
      const keys = path.split(".");
      let cur: Record<string, unknown> = next;
      for (let i = 0; i < keys.length - 1; i++) cur = cur[keys[i]] as Record<string, unknown>;
      cur[keys[keys.length - 1]] = value;
      return next;
    });
  }
  function get(path: string): unknown {
    if (!content) return "";
    const keys = path.split(".");
    let cur: unknown = content;
    for (const k of keys) cur = (cur as Record<string, unknown>)?.[k];
    return cur ?? "";
  }
  const str = (p: string) => String(get(p));
  const arr = (p: string): unknown[] => (get(p) as unknown[] | null) ?? [];

  // ── Login screen ────────────────────────────────────────────────────────
  if (authed === null) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50"><p className="text-gray-400 text-sm">验证中…</p></div>;
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white shadow-sm border border-gray-100 rounded p-10 w-full max-w-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 bg-black flex items-center justify-center text-white text-xs font-bold">HH</div>
            <span className="font-semibold text-gray-800">HH Advisory CMS</span>
          </div>
          <div className="mb-4">
            <Label>管理员密码</Label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === "Enter" && login()}
              placeholder="输入密码"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-gray-400"
            />
          </div>
          {loginErr && <p className="text-red-500 text-xs mb-3">{loginErr}</p>}
          <button onClick={login} className="w-full bg-black text-white text-sm py-2.5 rounded hover:bg-gray-800 transition-colors">
            登入
          </button>
        </div>
      </div>
    );
  }

  if (!content) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50"><p className="text-gray-400 text-sm">加载中…</p></div>;
  }

  // ── Dashboard ────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex bg-gray-50" style={{ fontFamily: "var(--font-sans)" }}>
      {/* Sidebar */}
      <aside className="w-56 bg-gray-900 text-white flex flex-col shrink-0">
        <div className="px-5 py-5 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-white flex items-center justify-center text-black text-xs font-bold">HH</div>
            <span className="text-sm font-medium">CMS</span>
          </div>
        </div>
        <nav className="flex-1 py-3">
          {NAV.map(n => (
            <button
              key={n.id}
              onClick={() => setSection(n.id)}
              className={`w-full text-left flex items-center gap-3 px-5 py-2.5 text-sm transition-colors ${section === n.id ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
            >
              <span>{n.icon}</span>
              <span>{n.label}</span>
            </button>
          ))}
        </nav>
        <div className="px-5 py-4 border-t border-gray-800">
          <button onClick={logout} className="text-xs text-gray-500 hover:text-white transition-colors">退出登录</button>
          <div className="mt-2">
            <a href="/" target="_blank" className="text-xs text-gray-500 hover:text-white transition-colors">← 查看网站</a>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header bar */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-semibold text-gray-800">{NAV.find(n => n.id === section)?.label}</h1>
          <div className="flex items-center gap-3">
            {saved && <span className="text-green-600 text-xs">✓ 已保存</span>}
            {section !== "images" && <SaveBtn saving={saving} onClick={save} />}
          </div>
        </div>

        {/* ── 网站设置 ── */}
        {section === "site" && (
          <div className="bg-white rounded border border-gray-100 p-6 max-w-xl">
            <SectionTitle>网站基本设置</SectionTitle>
            <Field label="公司名称"><Input value={str("site.name")} onChange={v => set("site.name", v)} /></Field>
            <Field label="中文标语"><Input value={str("site.tagline")} onChange={v => set("site.tagline", v)} /></Field>
            <Field label="英文标语"><Input value={str("site.taglineEn")} onChange={v => set("site.taglineEn", v)} /></Field>
            <Field label="电话号码"><Input value={str("site.phone")} onChange={v => set("site.phone", v)} placeholder="011-2990 9421" /></Field>
            <Field label="WhatsApp 号码（纯数字）"><Input value={str("site.whatsapp")} onChange={v => set("site.whatsapp", v)} placeholder="60112990 9421" /></Field>
            <Field label="Email"><Input value={str("site.email")} onChange={v => set("site.email", v)} /></Field>
            <Field label="营业时间"><Input value={str("site.hours")} onChange={v => set("site.hours", v)} /></Field>
          </div>
        )}

        {/* ── Hero ── */}
        {section === "hero" && (
          <div className="max-w-2xl space-y-6">
            <div className="bg-white rounded border border-gray-100 p-6">
              <SectionTitle>Hero 文字</SectionTitle>
              <Field label="副标题徽章"><Input value={str("hero.badge")} onChange={v => set("hero.badge", v)} /></Field>
              <Field label="标题第一行"><Input value={str("hero.title1")} onChange={v => set("hero.title1", v)} /></Field>
              <Field label="标题第二行（斜体蓝色）"><Input value={str("hero.title2")} onChange={v => set("hero.title2", v)} /></Field>
              <Field label="描述文字"><Textarea value={str("hero.description")} onChange={v => set("hero.description", v)} /></Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="按钮一文字"><Input value={str("hero.cta1")} onChange={v => set("hero.cta1", v)} /></Field>
                <Field label="按钮二文字"><Input value={str("hero.cta2")} onChange={v => set("hero.cta2", v)} /></Field>
              </div>
            </div>

            <div className="bg-white rounded border border-gray-100 p-6">
              <SectionTitle>统计数字</SectionTitle>
              {arr("hero.stats").map((s: unknown, i) => {
                const stat = s as { num: string; label: string };
                return (
                  <Card key={i}>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="数字"><Input value={stat.num} onChange={v => set(`hero.stats.${i}.num`, v)} /></Field>
                      <Field label="标签"><Input value={stat.label} onChange={v => set(`hero.stats.${i}.label`, v)} /></Field>
                    </div>
                  </Card>
                );
              })}
            </div>

            <div className="bg-white rounded border border-gray-100 p-6">
              <SectionTitle>背景 Emoji 装饰</SectionTitle>
              {arr("hero.decorativeEmojis").map((e: unknown, i) => {
                const em = e as { emoji: string; top: string; left: string; size: string; opacity: number; rotate: string };
                return (
                  <Card key={i}>
                    <div className="grid grid-cols-3 gap-3">
                      <Field label="Emoji"><Input value={em.emoji} onChange={v => set(`hero.decorativeEmojis.${i}.emoji`, v)} /></Field>
                      <Field label="上 (top)"><Input value={em.top} onChange={v => set(`hero.decorativeEmojis.${i}.top`, v)} /></Field>
                      <Field label="左 (left)"><Input value={em.left} onChange={v => set(`hero.decorativeEmojis.${i}.left`, v)} /></Field>
                      <Field label="大小"><Input value={em.size} onChange={v => set(`hero.decorativeEmojis.${i}.size`, v)} /></Field>
                      <Field label="透明度 (0–1)"><Input value={String(em.opacity)} onChange={v => set(`hero.decorativeEmojis.${i}.opacity`, parseFloat(v) || 0)} /></Field>
                      <Field label="旋转角度"><Input value={em.rotate} onChange={v => set(`hero.decorativeEmojis.${i}.rotate`, v)} /></Field>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Why Us ── */}
        {section === "whyUs" && (
          <div className="max-w-2xl space-y-6">
            <div className="bg-white rounded border border-gray-100 p-6">
              <SectionTitle>标题</SectionTitle>
              <Field label="主标题"><Input value={str("whyUs.heading")} onChange={v => set("whyUs.heading", v)} /></Field>
              <Field label="副标题"><Input value={str("whyUs.subtitle")} onChange={v => set("whyUs.subtitle", v)} /></Field>
            </div>

            <div className="bg-white rounded border border-gray-100 p-6">
              <SectionTitle>4 大优势</SectionTitle>
              {arr("whyUs.reasons").map((r: unknown, i) => {
                const reason = r as { icon: string; title: string; desc: string };
                return (
                  <Card key={i}>
                    <p className="text-xs font-medium text-gray-400 mb-3">优势 {i + 1}</p>
                    <div className="grid grid-cols-4 gap-3">
                      <Field label="Icon (Emoji)"><Input value={reason.icon} onChange={v => set(`whyUs.reasons.${i}.icon`, v)} /></Field>
                      <div className="col-span-3"><Field label="标题"><Input value={reason.title} onChange={v => set(`whyUs.reasons.${i}.title`, v)} /></Field></div>
                    </div>
                    <Field label="描述"><Textarea value={reason.desc} onChange={v => set(`whyUs.reasons.${i}.desc`, v)} rows={2} /></Field>
                  </Card>
                );
              })}
            </div>

            <div className="bg-white rounded border border-gray-100 p-6">
              <SectionTitle>底部横幅</SectionTitle>
              <Field label="标题"><Input value={str("whyUs.bannerTitle")} onChange={v => set("whyUs.bannerTitle", v)} /></Field>
              <Field label="副文字"><Input value={str("whyUs.bannerDesc")} onChange={v => set("whyUs.bannerDesc", v)} /></Field>
              <Field label="按钮文字"><Input value={str("whyUs.bannerCta")} onChange={v => set("whyUs.bannerCta", v)} /></Field>
            </div>
          </div>
        )}

        {/* ── Services ── */}
        {section === "services" && (
          <div className="max-w-2xl space-y-6">
            <div className="bg-white rounded border border-gray-100 p-6">
              <Field label="区块标题"><Input value={str("services.heading")} onChange={v => set("services.heading", v)} /></Field>
            </div>
            {arr("services.items").map((s: unknown, i) => {
              const svc = s as { icon: string; number: string; title: string; subtitle: string; desc: string; tags: string[] };
              return (
                <div key={i} className="bg-white rounded border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <p className="font-medium text-gray-700">服务 {svc.number}</p>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    <Field label="Icon"><Input value={svc.icon} onChange={v => set(`services.items.${i}.icon`, v)} /></Field>
                    <div className="col-span-3"><Field label="中文标题"><Input value={svc.title} onChange={v => set(`services.items.${i}.title`, v)} /></Field></div>
                  </div>
                  <Field label="英文副标题"><Input value={svc.subtitle} onChange={v => set(`services.items.${i}.subtitle`, v)} /></Field>
                  <Field label="描述"><Textarea value={svc.desc} onChange={v => set(`services.items.${i}.desc`, v)} /></Field>
                  <Field label="标签（逗号分隔）">
                    <Input value={svc.tags.join(", ")} onChange={v => set(`services.items.${i}.tags`, v.split(",").map(t => t.trim()).filter(Boolean))} />
                  </Field>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Process ── */}
        {section === "process" && (
          <div className="max-w-2xl space-y-6">
            <div className="bg-white rounded border border-gray-100 p-6">
              <div className="grid grid-cols-2 gap-4">
                <Field label="标题"><Input value={str("process.heading")} onChange={v => set("process.heading", v)} /></Field>
                <Field label="斜体部分"><Input value={str("process.headingItalic")} onChange={v => set("process.headingItalic", v)} /></Field>
              </div>
              <Field label="底部信任文字"><Input value={str("process.trustNote")} onChange={v => set("process.trustNote", v)} /></Field>
            </div>
            {arr("process.steps").map((s: unknown, i) => {
              const step = s as { num: string; emoji: string; title: string; desc: string };
              return (
                <div key={i} className="bg-white rounded border border-gray-100 p-6">
                  <p className="font-medium text-gray-700 mb-4">步骤 {step.num}</p>
                  <div className="grid grid-cols-4 gap-3">
                    <Field label="Emoji"><Input value={step.emoji} onChange={v => set(`process.steps.${i}.emoji`, v)} /></Field>
                    <div className="col-span-3"><Field label="标题"><Input value={step.title} onChange={v => set(`process.steps.${i}.title`, v)} /></Field></div>
                  </div>
                  <Field label="描述"><Textarea value={step.desc} onChange={v => set(`process.steps.${i}.desc`, v)} /></Field>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Testimonials ── */}
        {section === "testimonials" && (
          <div className="max-w-2xl space-y-6">
            <div className="bg-white rounded border border-gray-100 p-6">
              <Field label="区块标题"><Input value={str("testimonials.heading")} onChange={v => set("testimonials.heading", v)} /></Field>
              <Field label="副标题"><Input value={str("testimonials.subtitle")} onChange={v => set("testimonials.subtitle", v)} /></Field>
            </div>
            {arr("testimonials.items").map((t: unknown, i) => {
              const item = t as { name: string; role: string; quote: string; rating: number };
              return (
                <div key={i} className="bg-white rounded border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <p className="font-medium text-gray-700">评价 {i + 1}</p>
                    <RemoveBtn onClick={() => {
                      const items = [...arr("testimonials.items")];
                      items.splice(i, 1);
                      set("testimonials.items", items);
                    }} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="姓名"><Input value={item.name} onChange={v => set(`testimonials.items.${i}.name`, v)} /></Field>
                    <Field label="职业 / 身份"><Input value={item.role} onChange={v => set(`testimonials.items.${i}.role`, v)} /></Field>
                  </div>
                  <Field label="评价内容"><Textarea value={item.quote} onChange={v => set(`testimonials.items.${i}.quote`, v)} rows={3} /></Field>
                  <Field label="星级 (1–5)">
                    <Input value={String(item.rating)} onChange={v => set(`testimonials.items.${i}.rating`, parseInt(v) || 5)} />
                  </Field>
                </div>
              );
            })}
            <AddBtn label="添加评价" onClick={() => set("testimonials.items", [...arr("testimonials.items"), { name: "", role: "", quote: "", rating: 5 }])} />
          </div>
        )}

        {/* ── FAQ ── */}
        {section === "faq" && (
          <div className="max-w-2xl space-y-6">
            <div className="bg-white rounded border border-gray-100 p-6">
              <Field label="区块标题"><Input value={str("faq.heading")} onChange={v => set("faq.heading", v)} /></Field>
            </div>
            {arr("faq.items").map((f: unknown, i) => {
              const item = f as { q: string; a: string };
              return (
                <div key={i} className="bg-white rounded border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-medium text-gray-700">问题 {i + 1}</p>
                    <RemoveBtn onClick={() => {
                      const items = [...arr("faq.items")];
                      items.splice(i, 1);
                      set("faq.items", items);
                    }} />
                  </div>
                  <Field label="问题"><Input value={item.q} onChange={v => set(`faq.items.${i}.q`, v)} /></Field>
                  <Field label="答案"><Textarea value={item.a} onChange={v => set(`faq.items.${i}.a`, v)} rows={3} /></Field>
                </div>
              );
            })}
            <AddBtn label="添加问题" onClick={() => set("faq.items", [...arr("faq.items"), { q: "", a: "" }])} />
          </div>
        )}

        {/* ── Contact ── */}
        {section === "contact" && (
          <div className="bg-white rounded border border-gray-100 p-6 max-w-xl">
            <SectionTitle>联络方式</SectionTitle>
            <Field label="区块标题"><Input value={str("contact.heading")} onChange={v => set("contact.heading", v)} /></Field>
            <Field label="描述文字"><Textarea value={str("contact.description")} onChange={v => set("contact.description", v)} /></Field>
            <Field label="电话"><Input value={str("contact.phone")} onChange={v => set("contact.phone", v)} /></Field>
            <Field label="Email"><Input value={str("contact.email")} onChange={v => set("contact.email", v)} /></Field>
            <Field label="营业时间"><Input value={str("contact.hours")} onChange={v => set("contact.hours", v)} /></Field>
            <Field label="提交成功标题"><Input value={str("contact.successMessage")} onChange={v => set("contact.successMessage", v)} /></Field>
            <Field label="提交成功副文字"><Input value={str("contact.successSubMessage")} onChange={v => set("contact.successSubMessage", v)} /></Field>
          </div>
        )}

        {/* ── Images ── */}
        {section === "images" && (
          <div className="max-w-4xl">
            <div className="bg-white rounded border border-gray-100 p-6 mb-6">
              <SectionTitle>上传图片</SectionTitle>
              <p className="text-xs text-gray-400 mb-4">支持 JPG、PNG、GIF、WebP、SVG。上传后可复制链接用于网站任何地方。</p>
              <label className="inline-flex items-center gap-2 bg-black text-white text-xs tracking-widest uppercase px-5 py-2.5 rounded cursor-pointer hover:bg-gray-800 transition-colors">
                {uploading ? "上传中…" : "📁 选择图片"}
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={uploadImage} disabled={uploading} />
              </label>
            </div>

            {images.length === 0 ? (
              <div className="bg-white rounded border border-dashed border-gray-200 p-16 text-center">
                <p className="text-gray-400 text-sm">暂无图片，请上传</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {images.map(img => (
                  <div key={img.name} className="bg-white rounded border border-gray-100 overflow-hidden group">
                    <div className="aspect-square bg-gray-50 relative overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3">
                      <p className="text-xs text-gray-500 truncate mb-2" title={img.name}>{img.name}</p>
                      <p className="text-xs text-gray-400 mb-3">{(img.size / 1024).toFixed(1)} KB</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => copyUrl(img.url)}
                          className="flex-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 py-1.5 rounded transition-colors"
                        >
                          {copied === img.url ? "✓ 已复制" : "复制链接"}
                        </button>
                        <button
                          onClick={() => deleteImage(img.name)}
                          className="text-xs bg-red-50 hover:bg-red-100 text-red-400 px-2 py-1.5 rounded transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
