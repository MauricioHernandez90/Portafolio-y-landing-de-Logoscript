import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BedDouble, Building2, CalendarCheck,
  Car, Cat, Check, ChevronLeft, ChevronRight, Clock, Coffee, Dog,
  Dumbbell, Flame, HeartPulse, LayoutTemplate, Leaf, Mail, MapPin,
  MessageCircle, Moon, PawPrint, Pencil, Phone, Scissors, ShieldCheck,
  Siren, Sparkles, Star, Stethoscope, Syringe, Users, UtensilsCrossed,
  Waves, Wifi,
} from "lucide-react";
import logoFull from "../../src/assets/logo-full.png";
import SocialFloat from "../../src/components/SocialFloat.jsx";

type View = "home" | "hotel" | "veterinaria" | "restaurante" | "dental";
type Contact = { whatsapp: string; correo: string; ciudad: string };
type Project = { id: Exclude<View, "home">; name: string; rubro: string; desc: string; tags: string[]; bg: string; accent: string };
const DEFAULT_CONTACT: Contact = { whatsapp: "52 000 000 0000", correo: "hola@tudominio.mx", ciudad: "Tu ciudad, México" };
const money = (n: number) => "$" + n.toLocaleString("es-MX");

async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(json.error || "No se pudo completar la acción.");
  return json.data;
}

const PROJECTS: Project[] = [
  { id: "hotel", name: "Casa Brisa Azul", rubro: "Hotel", desc: "Ayuda a tus huéspedes a conocer tu hotel y consultar disponibilidad antes de reservar.", tags: ["Reservas", "Experiencias", "Playa"], bg: "#111111", accent: "#f5b800" },
  { id: "veterinaria", name: "Patitas Felices", rubro: "Veterinaria", desc: "Muestra tus servicios y facilita que tus clientes agenden una consulta para sus mascotas.", tags: ["Citas", "Consultas", "Vacunas"], bg: "#111111", accent: "#f5b800" },
  { id: "restaurante", name: "Brisamar", rubro: "Restaurante", desc: "Deja que tus clientes conozcan tu menú y soliciten una reserva sin llamar.", tags: ["Menú digital", "Reservas", "Especialidades"], bg: "#111111", accent: "#f5b800" },
  { id: "dental", name: "Dientitos Felices", rubro: "Clínica dental", desc: "Explica tus tratamientos y facilita que las familias soliciten una visita.", tags: ["Citas en línea", "Tratamientos", "Consultorio"], bg: "#111111", accent: "#f5b800" },
];

export default function App() {
  const [contact, setContact] = useState<Contact>(DEFAULT_CONTACT);
  const [recordId, setRecordId] = useState<string | null>(null);

  useEffect(() => {
    api("records.list", { collection: "contacto_logoscript", limit: 1 })
      .then((data) => {
        const rec = data?.records?.[0];
        if (rec) { setRecordId(rec.id); setContact({ ...DEFAULT_CONTACT, ...rec.value }); }
      })
      .catch(() => { /* aún sin datos guardados: se muestran los placeholders */ });
  }, []);

  const open = (v: Exclude<View, "home">) => {
    const paths = {
      hotel: "casa-brisa/",
      veterinaria: "patitas-felices/",
      restaurante: "brisamar/",
      dental: "dientitos-felices/",
    };
    window.location.assign(new URL(paths[v], window.location.href).href);
  };

  return (
    <div data-safe-area-inset-root className="min-h-screen overflow-x-clip antialiased catalog-home bg-neutral-950 text-white selection:bg-brand-gold selection:text-neutral-950" style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>
      <Home open={open} contact={contact} setContact={setContact} recordId={recordId} setRecordId={setRecordId} />
      <SocialFloat />
    </div>
  );
}

/* ============================ PORTAFOLIO ============================ */

function DemoPreviewCard({ project: p, open }: { project: Project; open: (id: Project["id"]) => void }) {
  return (
    <button type="button" onClick={() => open(p.id)}
      className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 text-left text-white shadow-2xl transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-12px_rgba(0,0,0,.65)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-gold">
      <span className="flex h-12 w-full shrink-0 items-center gap-1.5 border-b border-neutral-800 bg-neutral-950 px-5">
        <span className="h-2 w-2 shrink-0 rounded-full bg-neutral-800" /><span className="h-2 w-2 shrink-0 rounded-full bg-neutral-800" /><span className="h-2 w-2 shrink-0 rounded-full" style={{ background: p.accent }} />
        <span className="font-mono-d ml-1 min-w-0 truncate text-[10px] text-neutral-400">{p.name.toLowerCase().replace(/\s/g, "")}.mx</span>
      </span>
      <span className="flex w-full flex-1 flex-col p-5">
        <span className="flex h-8 items-center"><span className="rounded bg-neutral-950 px-1 text-[11px] font-bold uppercase tracking-widest" style={{ color: p.accent }}>{p.rubro}</span></span>
        <span className={`mt-1 block min-h-[2.5em] text-xl font-extrabold leading-tight text-white sm:text-2xl sm:leading-tight ${p.id === "hotel" || p.id === "restaurante" ? "font-serif-d" : ""}`}>{p.name}</span>
        <span className="mt-3 block h-1.5 w-10 rounded-full" style={{ background: p.accent }} />
        <span className="mt-auto flex items-center gap-1 pt-3 text-xs font-bold text-brand-gold">Abrir demo <ArrowUpRight size={14} className="text-brand-gold transition group-hover:translate-x-0.5" /></span>
      </span>
    </button>
  );
}

function ProjectCard({ project: p, open }: { project: Project; open: (id: Project["id"]) => void }) {
  return (
    <article className="card-lift flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900">
      <button type="button" onClick={() => open(p.id)} className="group block w-full bg-neutral-900 text-left text-white transition duration-300 hover:brightness-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-gold">
        <span className="flex h-12 items-center gap-1.5 border-b border-neutral-800 bg-neutral-950 px-3 text-[11px] sm:px-6">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-current opacity-40" /><span className="h-2.5 w-2.5 shrink-0 rounded-full bg-current opacity-40" /><span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: p.accent }} />
          <span className="font-mono-d ml-2 min-w-0 flex-1 truncate text-neutral-400">{p.name.toLowerCase().replace(/\s/g, "")}.mx</span>
          <span className="shrink-0 rounded-full border border-brand-gold bg-brand-gold px-1 py-0.5 text-[9px] font-bold uppercase tracking-wide text-neutral-950 sm:px-2 sm:text-[11px]">Proyecto demo</span>
        </span>
        <span className="block p-6">
          <span className="flex h-8 items-center"><span className="rounded bg-neutral-950 px-1 text-xs font-bold uppercase tracking-widest" style={{ color: p.accent }}>{p.rubro}</span></span>
          <span className={`mt-1 block min-h-[2.5em] text-3xl font-extrabold leading-tight text-white sm:text-4xl ${p.id === "hotel" || p.id === "restaurante" ? "font-serif-d" : ""}`}>{p.name}</span>
          <span className="mt-3 flex gap-2">
            <span className="h-2 w-16 rounded-full" style={{ background: p.accent }} />
            <span className="h-2 w-8 rounded-full bg-current opacity-30" />
            <span className="h-2 w-8 rounded-full bg-current opacity-30" />
          </span>
        </span>
      </button>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm leading-relaxed text-neutral-400">{p.desc}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
          {p.tags.map((t) => <span key={t} className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold">{t}</span>)}
          <button type="button" onClick={() => open(p.id)} className="btn-press ml-auto inline-flex items-center gap-1.5 rounded-full bg-brand-gold px-4 py-2 text-sm font-bold text-neutral-950">
            Ver ejemplo <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

function Home({ open, contact, setContact, recordId, setRecordId }: {
  open: (v: Exclude<View, "home">) => void; contact: Contact; setContact: (c: Contact) => void;
  recordId: string | null; setRecordId: (id: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Contact>(contact);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const waDigits = contact.whatsapp.replace(/\D/g, "");
  const waReady = waDigits.length >= 10 && !/^0+$/.test(waDigits.slice(2));

  const save = async () => {
    setSaving(true); setMsg(null);
    try {
      const value = { whatsapp: draft.whatsapp.trim(), correo: draft.correo.trim(), ciudad: draft.ciudad.trim() };
      const rec = recordId
        ? await api("records.replace", { collection: "contacto_logoscript", id: recordId, value })
        : await api("records.create", { collection: "contacto_logoscript", value });
      if (rec?.id) setRecordId(rec.id);
      setContact(value); setEditing(false); setMsg("Datos de contacto guardados.");
    } catch (e) {
      setMsg(e instanceof Error ? `No se pudo guardar: ${e.message}` : "No se pudo guardar. Inténtalo de nuevo.");
    }
    setSaving(false);
  };

  const services = [
    { icon: LayoutTemplate, title: "Página para vender", desc: "¿Tus clientes no saben cómo comprar lo que ofreces? Muéstrales tus productos o servicios y cómo contactarte en una sola página." },
    { icon: CalendarCheck, title: "Agenda en línea", desc: "¿Pierdes clientes porque no puedes contestar el teléfono? Tus clientes pueden reservar por internet, a cualquier hora." },
    { icon: UtensilsCrossed, title: "Muestra lo que vendes", desc: "¿Te preguntan siempre por tus productos y precios? Muéstralos en un solo lugar para que tus clientes decidan con más facilidad." },
    { icon: Building2, title: "Tu empresa en internet", desc: "¿A tus clientes les cuesta saber qué hace tu empresa? Presenta tus servicios y datos de contacto en un solo lugar." },
  ];

  return (
    <div className="animate-rise">
      <header data-safe-area-sticky-top className="sticky z-40 border-b border-neutral-800 bg-neutral-950/95 text-white backdrop-blur" style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 sm:px-6">
          <div className="flex shrink-0 items-center gap-2">
            <a href="../#inicio" aria-label="Volver al inicio" className="inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full border border-neutral-800 text-brand-gold transition hover:border-brand-gold hover:bg-brand-gold hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold sm:w-auto sm:px-3">
              <ArrowLeft size={18} aria-hidden="true" />
              <span className="hidden text-sm font-bold sm:inline">Inicio</span>
            </a>
            <a href="../#inicio" aria-label="Ir al inicio de Logoscript" className="shrink-0">
              <img src={logoFull} alt="Logoscript" className="h-10 w-auto object-contain" />
            </a>
          </div>
          <nav className="ml-auto flex items-center gap-4 text-sm font-medium text-white/75">
            <a href="#servicios" className="link-underline hidden sm:inline">Servicios</a>
            <a href="#proyectos" className="link-underline">Proyectos demo</a>
            <a href="#contacto" className="btn-press rounded-full bg-brand-gold px-4 py-2 font-bold text-neutral-950 shadow-md shadow-brand-gold/20">Cotizar</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="demo-hero text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:pb-20 lg:pt-16">
          <div>
            <p className="font-mono-d text-sm text-brand-gold">{"</>"} diseño web para negocios locales</p>
            <h1 className="mt-4 text-[clamp(2.3rem,7vw,4.4rem)] font-extrabold leading-[1.02] tracking-tight">
              Sitios web que hacen que tu negocio se vea <span className="text-brand-gold">grande.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              ¿Tu negocio aún no está en internet o tiene una web que no atrae clientes? Diseñamos el sitio que tu negocio necesita,
              sea del giro que sea. Imagina cómo se vería tu sitio web y empieza a atraer clientes nuevos.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#proyectos" className="btn-press inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3.5 font-bold text-neutral-950 shadow-xl shadow-brand-gold/20">Ver ejemplos <ArrowRight size={18} /></a>
              <a href="#contacto" className="btn-press inline-flex items-center gap-2 rounded-full border border-brand-gold/50 px-6 py-3.5 font-bold text-white hover:border-brand-gold/50 hover:bg-neutral-900">Pedir cotización</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
              <span className="flex items-center gap-1.5"><Check size={16} className="text-brand-gold" /> Diseño a tu medida</span>
              <span className="flex items-center gap-1.5"><Check size={16} className="text-brand-gold" /> Se ve bien en el celular</span>
              <span className="flex items-center gap-1.5"><Check size={16} className="text-brand-gold" /> Botón de WhatsApp incluido</span>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 auto-rows-fr md:grid-cols-2">
            {PROJECTS.map((p) => <DemoPreviewCard key={p.id} project={p} open={open} />)}
          </div>
        </div>
        <div className="border-t border-neutral-800 px-4 py-3.5">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-white/50">
            {["Hoteles", "Veterinarias", "Restaurantes", "Clínicas dentales", "Salones de belleza", "Talleres", "Despachos", "Gimnasios"].map((r) => (
              <span key={r} className="flex items-center gap-6">{r} <Sparkles size={14} className="text-brand-gold" /></span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <h2 className="text-[clamp(1.8rem,5vw,2.8rem)] font-extrabold tracking-tight">¿Qué podemos crear para ti?</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article key={s.title} className="card-lift group rounded-3xl border border-neutral-800 bg-neutral-900 p-6 hover:border-brand-gold/60">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-neutral-950 text-brand-gold shadow-md transition duration-300 group-hover:-rotate-6 group-hover:scale-110"><s.icon size={22} /></span>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PROYECTOS */}
      <section id="proyectos" className="bg-neutral-900">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-[clamp(1.8rem,5vw,2.8rem)] font-extrabold tracking-tight">Proyectos demo</h2>
            <p className="max-w-sm text-sm text-neutral-400">Conoce cuatro negocios ficticios y descubre cómo una página puede mostrar tus servicios y facilitar el contacto con tus clientes.</p>
          </div>
          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 auto-rows-fr md:grid-cols-2">
            {PROJECTS.map((p) => <ProjectCard key={p.id} project={p} open={open} />)}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="bg-neutral-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <h2 className="max-w-2xl text-[clamp(2rem,6vw,3.4rem)] font-extrabold leading-tight tracking-tight">
            ¿Te imaginas tu negocio así? <span className="text-brand-gold">Cotiza tu página.</span>
          </h2>
          <p className="mt-4 max-w-xl text-white/70">Cuéntanos qué vendes y te proponemos la página ideal para tu negocio, sin compromiso.</p>

          {!editing ? (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {waReady ? (
                <a href={`https://wa.me/${waDigits}?text=${encodeURIComponent("Hola Logoscript, quiero cotizar una página web para mi negocio.")}`} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3.5 font-bold text-neutral-950"><MessageCircle size={19} /> Cotizar por WhatsApp</a>
              ) : (
                <button type="button" onClick={() => { setDraft(contact); setEditing(true); }}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3.5 font-bold text-neutral-950"><MessageCircle size={19} /> Cotizar por WhatsApp</button>
              )}
              {contact.correo !== DEFAULT_CONTACT.correo ? (
                <a href={`mailto:${contact.correo}?subject=${encodeURIComponent("Quiero cotizar una página web")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-gold/50 px-6 py-3.5 font-bold"><Mail size={18} /> {contact.correo}</a>
              ) : (
                <button type="button" onClick={() => { setDraft(contact); setEditing(true); }}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-gold/50 px-6 py-3.5 font-bold"><Mail size={18} /> {contact.correo}</button>
              )}
              <span className="flex items-center gap-1.5 text-sm text-white/60"><MapPin size={16} /> {contact.ciudad}</span>
              <button type="button" onClick={() => { setDraft(contact); setEditing(true); setMsg(null); }}
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/50 bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-brand-gold">
                <Pencil size={14} /> Editar mis datos
              </button>
            </div>
          ) : (
            <form className="mt-8 max-w-xl rounded-3xl border border-neutral-800 bg-neutral-900 p-6 text-white" onSubmit={(e) => { e.preventDefault(); save(); }}>
              <h3 className="font-bold">Datos de contacto de Logoscript</h3>
              <p className="mt-1 text-sm text-neutral-400">Reemplaza los datos de ejemplo por los tuyos. Se guardan para quien abra esta página.</p>
              <label className="mt-4 block text-sm font-semibold">WhatsApp (con lada, ej. 52 55 1234 5678)
                <input value={draft.whatsapp} onChange={(e) => setDraft({ ...draft, whatsapp: e.target.value })} className="mt-1.5 w-full rounded-xl border border-neutral-800 px-3.5 py-2.5 font-normal" />
              </label>
              <label className="mt-3 block text-sm font-semibold">Correo
                <input type="email" value={draft.correo} onChange={(e) => setDraft({ ...draft, correo: e.target.value })} className="mt-1.5 w-full rounded-xl border border-neutral-800 px-3.5 py-2.5 font-normal" />
              </label>
              <label className="mt-3 block text-sm font-semibold">Ciudad
                <input value={draft.ciudad} onChange={(e) => setDraft({ ...draft, ciudad: e.target.value })} className="mt-1.5 w-full rounded-xl border border-neutral-800 px-3.5 py-2.5 font-normal" />
              </label>
              <div className="mt-5 flex flex-wrap gap-3">
                <button type="submit" disabled={saving} className="btn-press rounded-full bg-brand-gold px-6 py-3 font-bold text-neutral-950 disabled:opacity-50">{saving ? "Guardando…" : "Guardar datos"}</button>
                <button type="button" onClick={() => setEditing(false)} className="btn-press rounded-full border border-brand-gold px-6 py-3 font-bold text-brand-gold">Cancelar</button>
              </div>
            </form>
          )}
          {msg && <p className="mt-4 text-sm font-semibold text-brand-gold">{msg}</p>}
          <p className="font-mono-d mt-12 border-t border-neutral-800 pt-6 text-xs text-white/40">Logoscript {"</>"} · Los negocios de los ejemplos son ficticios.</p>
        </div>
      </section>
    </div>
  );
}

/* ============================ DEMO SHELL ============================ */

function DemoBar({ back, name, dark }: { back: () => void; name: string; dark?: boolean }) {
  return (
    <div data-safe-area-sticky-top className={`sticky z-40 ${dark ? "bg-black/85 text-white" : "bg-white/90 text-[var(--ink)] shadow-sm"} backdrop-blur`} style={{ top: "var(--safe-area-inset-top)" }}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5 sm:px-6">
        <button type="button" onClick={back} className={`btn-press inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-bold shadow-md ${dark ? "bg-white text-black" : "bg-[var(--ink)] text-white"}`}>
          <ArrowLeft size={15} /> Volver al portafolio
        </button>
        <span className="text-sm font-semibold opacity-80">{name}</span>
        <span className="ml-auto rounded-full border border-current px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide opacity-70">Proyecto demo · Logoscript</span>
      </div>
    </div>
  );
}

const inputCls = "mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 font-normal text-[var(--ink)] shadow-sm transition placeholder:text-black/35 hover:border-black/30";
const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/* ============================ HOTEL ============================ */

const HABITACIONES = [
  { n: "Habitación Jardín", p: 1450, huespedes: 2, m2: 28, desc: "Vista al jardín interior, cama queen y terraza privada para el café de la mañana.", bg: "linear-gradient(140deg,#2e5e4e,#d9b26a)", amenidades: ["Cama queen", "Terraza", "Wifi", "Desayuno incluido"] },
  { n: "Suite Terraza", p: 2350, huespedes: 3, m2: 45, desc: "Sala de estar, tina de hidromasaje y la mejor vista al atardecer desde tu terraza.", bg: "linear-gradient(140deg,#14342b,#7a9b76)", amenidades: ["Cama king", "Hidromasaje", "Sala de estar", "Minibar"] },
  { n: "Suite Familiar", p: 3200, huespedes: 5, m2: 62, desc: "Dos recámaras, cocineta y espacio de sobra para viajar con toda la familia.", bg: "linear-gradient(140deg,#8a6d3b,#2e5e4e)", amenidades: ["2 recámaras", "Cocineta", "5 huéspedes", "Smart TV"] },
];

function DemoHotel({ back }: { back: () => void }) {
  const [done, setDone] = useState<string | null>(null);
  const [form, setForm] = useState({ nombre: "", llegada: "", salida: "", huespedes: "2", habitacion: HABITACIONES[0].n });
  const room = HABITACIONES.find((h) => h.n === form.habitacion) ?? HABITACIONES[0];
  const noches = useMemo(() => {
    if (!form.llegada || !form.salida) return 0;
    const d = Math.round((new Date(form.salida + "T12:00").getTime() - new Date(form.llegada + "T12:00").getTime()) / 86400000);
    return d > 0 ? d : 0;
  }, [form.llegada, form.salida]);

  const servicios = [
    { icon: Waves, t: "Alberca y jardín", d: "Alberca climatizada rodeada de jardines, abierta de 7:00 a 21:00." },
    { icon: Coffee, t: "Desayuno incluido", d: "Fruta, pan dulce y café de la región en todas las tarifas." },
    { icon: UtensilsCrossed, t: "Restaurante Serena", d: "Cocina regional con terraza y menú de temporada." },
    { icon: Sparkles, t: "Spa y masajes", d: "Masajes relajantes y temazcal con reservación previa." },
    { icon: Dumbbell, t: "Gimnasio", d: "Equipo cardiovascular y pesas, abierto las 24 horas." },
    { icon: Car, t: "Estacionamiento", d: "Valet parking y cargador para autos eléctricos." },
  ];
  const galeria = [
    { t: "Terraza al atardecer", d: "El mejor lugar para cerrar el día.", bg: "linear-gradient(150deg,#e8a04c,#7a3b2e)", icon: Sparkles },
    { t: "Jardín interior", d: "Un respiro verde en pleno centro.", bg: "linear-gradient(150deg,#2e5e4e,#a8c686)", icon: Leaf },
    { t: "Alberca Serena", d: "Agua tibia todo el año.", bg: "linear-gradient(150deg,#1d6f77,#8fd0c5)", icon: Waves },
  ];

  return (
    <div className="animate-rise bg-[#f7f3ea] text-[#14342b]">
      <DemoBar back={back} name="Hotel Serena" dark />
      <section className="bg-[#14342b] text-[#f7f3ea]">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pt-20">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[.25em] text-[#d9b26a]"><Moon size={16} /> Hotel boutique · centro histórico</p>
          <h1 className="font-serif-d mt-4 text-[clamp(2.8rem,9vw,6rem)] font-semibold leading-none">Hotel Serena</h1>
          <p className="mt-4 max-w-xl text-lg text-[#f7f3ea]/75">Descansa entre jardines, alberca y desayunos largos. Reserva directo y consigue la mejor tarifa, sin intermediarios.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#reserva-hotel" className="btn-press rounded-full bg-[#d9b26a] px-6 py-3.5 font-bold text-[#14342b] shadow-xl shadow-black/25">Reservar ahora</a>
            <a href="#habitaciones" className="btn-press rounded-full border border-[#f7f3ea]/40 px-6 py-3.5 font-bold hover:bg-white/5">Ver habitaciones</a>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-1.5 text-sm font-semibold">
            {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} className="fill-[#d9b26a] text-[#d9b26a]" />)}
            <span className="ml-1">4.9 · 1,240 reseñas de huéspedes</span>
          </p>
          <div className="mt-10 grid grid-cols-3 gap-3 text-center sm:max-w-lg">
            {[["24", "habitaciones"], ["7:00–21:00", "alberca"], ["24 h", "recepción"]].map(([a, b]) => (
              <div key={b} className="rounded-2xl bg-white/5 px-2 py-4"><p className="font-serif-d text-xl font-semibold text-[#d9b26a] sm:text-2xl">{a}</p><p className="text-xs text-[#f7f3ea]/60">{b}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="habitaciones" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-serif-d text-4xl font-semibold">Habitaciones y suites</h2>
        <p className="mt-2 max-w-xl text-sm text-[#14342b]/65">Precios por noche con impuestos y desayuno incluidos. Cancela sin costo hasta 48 horas antes.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {HABITACIONES.map((h) => (
            <article key={h.n} className="card-lift group overflow-hidden rounded-3xl bg-white">
              <div className="relative h-40" style={{ background: h.bg }}>
                <BedDouble className="absolute bottom-4 right-4 text-white/80" size={36} />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold">{h.m2} m² · hasta {h.huespedes} huéspedes</span>
              </div>
              <div className="p-6">
                <h3 className="font-serif-d text-2xl font-semibold">{h.n}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#14342b]/65">{h.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {h.amenidades.map((a) => <span key={a} className="rounded-full bg-[#f7f3ea] px-2.5 py-1 text-xs font-semibold">{a}</span>)}
                </div>
                <p className="mt-5"><span className="font-serif-d text-3xl font-semibold text-[#8a6d3b]">{money(h.p)}</span> <span className="text-sm text-[#14342b]/55">/ noche</span></p>
                <button type="button" onClick={() => { setForm({ ...form, habitacion: h.n }); setDone(null); scrollToId("reserva-hotel"); }}
                  className="btn-press mt-3 w-full rounded-full bg-[#14342b] py-3 text-sm font-bold text-white hover:bg-[#2e5e4e]">Reservar esta habitación</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#ece4d3]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-serif-d text-4xl font-semibold">Servicios del hotel</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicios.map((s) => (
              <article key={s.t} className="card-lift group rounded-3xl bg-white p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#14342b] text-[#d9b26a] shadow-md transition duration-300 group-hover:scale-110"><s.icon size={22} /></span>
                <h3 className="mt-4 font-bold">{s.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#14342b]/65">{s.d}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {galeria.map((g) => (
              <article key={g.t} className="flex min-h-44 flex-col justify-end rounded-3xl p-6 text-white" style={{ background: g.bg }}>
                <g.icon size={26} className="mb-auto opacity-80" />
                <h3 className="font-serif-d mt-10 text-2xl font-semibold">{g.t}</h3>
                <p className="text-sm text-white/85">{g.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reserva-hotel" className="bg-[#14342b] text-[#f7f3ea]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-serif-d text-4xl font-semibold">Reserva tu estancia</h2>
            <p className="mt-3 max-w-md text-[#f7f3ea]/75">Elige fechas y habitación; te mostramos el total estimado al instante, sin cargos escondidos.</p>
            <div className="mt-6 space-y-3 text-[#f7f3ea]/80">
              <p className="flex items-center gap-2.5"><MapPin size={18} className="text-[#d9b26a]" /> Calle de ejemplo 210, Centro Histórico</p>
              <p className="flex items-center gap-2.5"><Clock size={18} className="text-[#d9b26a]" /> Check-in 15:00 · Check-out 12:00</p>
              <p className="flex items-center gap-2.5"><Phone size={18} className="text-[#d9b26a]" /> (000) 000 0000 · reservas@hotelserena.mx</p>
              <p className="flex items-center gap-2.5"><Wifi size={18} className="text-[#d9b26a]" /> Wifi de alta velocidad en todo el hotel</p>
            </div>
          </div>
          {done ? (
            <div className="rounded-3xl bg-[#f7f3ea] p-7 text-[#14342b]">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#2e5e4e] text-white"><Check size={22} /></span>
              <h3 className="font-serif-d mt-4 text-2xl font-semibold">¡Reserva recibida, {done}!</h3>
              <p className="mt-2 text-sm text-[#14342b]/70">
                {form.habitacion} · {noches} {noches === 1 ? "noche" : "noches"} para {form.huespedes} {form.huespedes === "1" ? "huésped" : "huéspedes"}.
                Total estimado: <strong>{money(room.p * Math.max(noches, 1))}</strong>. Te enviaremos la confirmación por correo. (Confirmación de demostración)
              </p>
              <button type="button" onClick={() => setDone(null)} className="mt-5 rounded-full bg-[#14342b] px-5 py-2.5 text-sm font-bold text-white">Hacer otra reserva</button>
            </div>
          ) : (
            <form className="rounded-3xl bg-[#f7f3ea] p-7 text-[#14342b]" onSubmit={(e) => { e.preventDefault(); setDone(form.nombre.trim() || "huésped"); }}>
              <label className="block text-sm font-bold">Tu nombre<input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Ej. Laura Gómez" className={inputCls} /></label>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block text-sm font-bold">Llegada<input required type="date" value={form.llegada} onChange={(e) => setForm({ ...form, llegada: e.target.value })} className={inputCls} /></label>
                <label className="block text-sm font-bold">Salida<input required type="date" value={form.salida} onChange={(e) => setForm({ ...form, salida: e.target.value })} className={inputCls} /></label>
                <label className="block text-sm font-bold">Habitación
                  <select value={form.habitacion} onChange={(e) => setForm({ ...form, habitacion: e.target.value })} className={inputCls}>
                    {HABITACIONES.map((h) => <option key={h.n}>{h.n}</option>)}
                  </select></label>
                <label className="block text-sm font-bold">Huéspedes
                  <select value={form.huespedes} onChange={(e) => setForm({ ...form, huespedes: e.target.value })} className={inputCls}>
                    {["1", "2", "3", "4", "5"].map((h) => <option key={h}>{h}</option>)}
                  </select></label>
              </div>
              <p className="mt-4 flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm">
                <span className="flex items-center gap-1.5 font-semibold text-[#14342b]/65"><Users size={15} /> {noches > 0 ? `${noches} ${noches === 1 ? "noche" : "noches"} × ${money(room.p)}` : "Elige tus fechas"}</span>
                <span className="font-serif-d text-xl font-semibold">{noches > 0 ? money(room.p * noches) : "—"}</span>
              </p>
              {form.llegada && form.salida && noches === 0 && <p className="mt-2 text-sm font-semibold text-[#b23a48]">La fecha de salida debe ser después de la llegada.</p>}
              <button type="submit" disabled={noches === 0} className="mt-4 w-full rounded-full bg-[#d9b26a] py-3.5 font-bold text-[#14342b] disabled:opacity-40">Confirmar reserva</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================ VETERINARIA ============================ */

const TESTIMONIOS_VET = [
  { text: "Mi perrita llegó muy enferma de madrugada y la atendieron de inmediato. Hoy corre como si nada.", name: "Cliente de ejemplo · Urgencias" },
  { text: "El plan de cachorro nos ahorró mucho: vacunas, desparasitación y revisiones sin preocuparnos por fechas.", name: "Cliente de ejemplo · Plan Cachorro" },
  { text: "En estética dejan a mi gato tranquilo y guapísimo. Se nota que aman a los animales.", name: "Cliente de ejemplo · Estética" },
];

function DemoVeterinaria({ back }: { back: () => void }) {
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState<string | null>(null);
  const [form, setForm] = useState({ nombre: "", mascota: "", tipo: "Perro", servicio: "Consulta general", fecha: "" });
  const servicios = [
    { icon: Stethoscope, t: "Consulta general", d: "Revisión completa, diagnóstico claro y plan de tratamiento sin vueltas.", p: 450, bg: "#ffe3d3", fg: "#e85d3d" },
    { icon: Syringe, t: "Vacunas y desparasitación", d: "Esquemas para cachorros y adultos, con recordatorio para la siguiente dosis.", p: 350, bg: "#d8f0e3", fg: "#1e7a52" },
    { icon: Scissors, t: "Estética y baño", d: "Baño, corte, uñas y limpieza de oídos con manejo amable y sin sedación.", p: 380, bg: "#fde7f3", fg: "#b23a7a" },
    { icon: Siren, t: "Urgencias 24 horas", d: "Equipo de guardia toda la noche para emergencias de tu mascota.", p: 800, bg: "#ffe0e0", fg: "#c0392b" },
  ];
  const equipo = [
    { n: "MVZ Nombre Ejemplo", e: "Medicina interna · 12 años de experiencia", i: "NE", bg: "#e85d3d" },
    { n: "MVZ Nombre Ejemplo", e: "Cirugía y ortopedia", i: "NE", bg: "#1e7a52" },
    { n: "Nombre Ejemplo", e: "Estética canina y felina", i: "NE", bg: "#b23a7a" },
  ];
  const planes = [
    { t: "Plan Cachorro", p: 299, feats: ["Esquema de vacunas", "Desparasitación mensual", "2 consultas incluidas"], hot: false },
    { t: "Plan Adulto", p: 249, feats: ["Vacuna anual", "Revisión semestral", "1 estética al año", "10% en farmacia"], hot: true },
    { t: "Plan Senior", p: 399, feats: ["Análisis de sangre anual", "Revisión trimestral", "Control de peso y dieta"], hot: false },
  ];

  return (
    <div className="animate-rise bg-[#fff8ef] text-[#173f35]">
      <DemoBar back={back} name="Pata Feliz Veterinaria" />
      <section className="bg-[#173f35] text-white">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#e85d3d] px-4 py-1.5 text-sm font-bold"><Siren size={16} /> Urgencias las 24 horas</p>
          <h1 className="mt-5 max-w-2xl text-[clamp(2.4rem,7vw,4.4rem)] font-extrabold leading-[1.05] tracking-tight">
            Pata Feliz: cuidamos a tu mejor amigo <span className="text-[#ffb59e]">como familia</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/80">Consulta, vacunas, estética y urgencias para perros y gatos. Agenda la cita de tu mascota en menos de un minuto.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#cita-vet" className="btn-press inline-flex items-center gap-2 rounded-full bg-[#e85d3d] px-6 py-3.5 font-bold text-white shadow-xl shadow-black/25"><PawPrint size={18} /> Agendar cita</a>
            <a href="#planes-vet" className="btn-press rounded-full border border-white/40 px-6 py-3.5 font-bold hover:bg-white/5">Ver planes de cuidado</a>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-7 gap-y-2 text-sm font-semibold text-white/70">
            <span className="flex items-center gap-1.5"><Dog size={17} className="text-[#ffb59e]" /> Perros de todos los tamaños</span>
            <span className="flex items-center gap-1.5"><Cat size={17} className="text-[#ffb59e]" /> Área exclusiva para gatos</span>
            <span className="flex items-center gap-1.5"><HeartPulse size={17} className="text-[#ffb59e]" /> +3,000 mascotas atendidas</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Servicios y precios orientativos</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {servicios.map((s) => (
            <article key={s.t} className="card-lift group rounded-[2rem] bg-white p-6">
              <span className="grid h-14 w-14 place-items-center rounded-full shadow-inner transition duration-300 group-hover:-rotate-6 group-hover:scale-110" style={{ background: s.bg, color: s.fg }}><s.icon size={26} /></span>
              <h3 className="mt-4 text-lg font-extrabold leading-snug">{s.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#173f35]/65">{s.d}</p>
              <p className="mt-4 text-sm text-[#173f35]/55">desde <span className="text-xl font-extrabold" style={{ color: s.fg }}>{money(s.p)}</span></p>
              <button type="button" onClick={() => { setForm({ ...form, servicio: s.t }); setDone(null); scrollToId("cita-vet"); }}
                className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#e85d3d]">Agendar <ArrowRight size={15} /></button>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#ffeedd]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight">Conoce al equipo</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {equipo.map((d, i) => (
              <article key={i} className="rounded-[2rem] bg-white p-6 text-center shadow-sm">
                <span className="mx-auto grid h-20 w-20 place-items-center rounded-full text-xl font-extrabold text-white" style={{ background: d.bg }}>{d.i}</span>
                <h3 className="mt-4 font-extrabold">{d.n}</h3>
                <p className="mt-1 text-sm text-[#173f35]/60">{d.e}</p>
              </article>
            ))}
          </div>

          <h2 id="planes-vet" className="mt-14 text-3xl font-extrabold tracking-tight">Planes de cuidado mensual</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {planes.map((pl) => (
              <article key={pl.t} className={`card-lift rounded-[2rem] p-7 ${pl.hot ? "bg-[#173f35] text-white shadow-xl md:-translate-y-2 md:hover:-translate-y-3" : "bg-white"}`}>
                {pl.hot && <p className="mb-3 inline-block rounded-full bg-[#e85d3d] px-3 py-1 text-xs font-bold uppercase tracking-wide">El favorito</p>}
                <h3 className="text-xl font-extrabold">{pl.t}</h3>
                <p className="mt-2"><span className="text-4xl font-extrabold">{money(pl.p)}</span> <span className="text-sm opacity-60">/ mes</span></p>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {pl.feats.map((f) => (
                    <li key={f} className="flex items-start gap-2"><Check size={16} className={pl.hot ? "mt-0.5 shrink-0 text-[#ffb59e]" : "mt-0.5 shrink-0 text-[#1e7a52]"} /> {f}</li>
                  ))}
                </ul>
                <button type="button" onClick={() => { setForm({ ...form, servicio: pl.t }); setDone(null); scrollToId("cita-vet"); }}
                  className={`mt-6 w-full rounded-full py-3 text-sm font-bold ${pl.hot ? "bg-[#e85d3d] text-white" : "bg-[#173f35] text-white"}`}>Quiero este plan</button>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-2xl rounded-[2rem] bg-white p-7 text-center shadow-sm">
            <div className="flex justify-center gap-1">{[1, 2, 3, 4, 5].map((s) => <Star key={s} size={17} className="fill-[#f4b942] text-[#f4b942]" />)}</div>
            <p className="mt-4 text-lg leading-relaxed">“{TESTIMONIOS_VET[idx].text}”</p>
            <p className="mt-3 text-sm font-semibold text-[#173f35]/55">{TESTIMONIOS_VET[idx].name}</p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button type="button" aria-label="Testimonio anterior" onClick={() => setIdx((idx + TESTIMONIOS_VET.length - 1) % TESTIMONIOS_VET.length)} className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-black/10"><ChevronLeft size={18} /></button>
              <span className="text-sm font-semibold text-[#173f35]/50">{idx + 1} / {TESTIMONIOS_VET.length}</span>
              <button type="button" aria-label="Testimonio siguiente" onClick={() => setIdx((idx + 1) % TESTIMONIOS_VET.length)} className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-black/10"><ChevronRight size={18} /></button>
            </div>
          </div>
        </div>
      </section>

      <section id="cita-vet" className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Agenda la cita de tu mascota</h2>
          <div className="mt-6 space-y-3 text-[#173f35]/75">
            <p className="flex items-center gap-2.5"><MapPin size={18} className="text-[#e85d3d]" /> Av. de ejemplo 321, Col. Jardines</p>
            <p className="flex items-center gap-2.5"><Clock size={18} className="text-[#e85d3d]" /> Lun a sáb 9:00–20:00 · Urgencias 24 h</p>
            <p className="flex items-center gap-2.5"><Phone size={18} className="text-[#e85d3d]" /> (000) 000 0000</p>
          </div>
        </div>
        {done ? (
          <div className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-black/5">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#e85d3d] text-white"><PawPrint size={22} /></span>
            <h3 className="mt-4 text-2xl font-extrabold">¡Cita agendada para {done}!</h3>
            <p className="mt-2 text-sm text-[#173f35]/70">{form.servicio} · {form.tipo} · {form.fecha || "fecha por confirmar"}. Te enviaremos un recordatorio. (Confirmación de demostración)</p>
            <button type="button" onClick={() => setDone(null)} className="mt-5 rounded-full bg-[#173f35] px-5 py-2.5 text-sm font-bold text-white">Agendar otra cita</button>
          </div>
        ) : (
          <form className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-black/5" onSubmit={(e) => { e.preventDefault(); setDone(form.mascota.trim() || "tu mascota"); }}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block text-sm font-bold">Tu nombre<input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Ej. Sofía Ramírez" className={inputCls} /></label>
              <label className="block text-sm font-bold">Nombre de tu mascota<input required value={form.mascota} onChange={(e) => setForm({ ...form, mascota: e.target.value })} placeholder="Ej. Rocky" className={inputCls} /></label>
              <label className="block text-sm font-bold">Tipo de mascota
                <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} className={inputCls}>
                  <option>Perro</option><option>Gato</option><option>Otro</option>
                </select></label>
              <label className="block text-sm font-bold">Servicio
                <select value={form.servicio} onChange={(e) => setForm({ ...form, servicio: e.target.value })} className={inputCls}>
                  {[...servicios.map((s) => s.t), ...planes.map((p) => p.t)].map((s) => <option key={s}>{s}</option>)}
                </select></label>
            </div>
            <label className="mt-3 block text-sm font-bold">Fecha<input required type="date" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} className={inputCls} /></label>
            <button type="submit" className="mt-5 w-full rounded-full bg-[#e85d3d] py-3.5 font-bold text-white">Confirmar cita</button>
          </form>
        )}
      </section>
    </div>
  );
}

/* ============================ RESTAURANTE ============================ */

const MENU: Record<string, { name: string; desc: string; price: number }[]> = {
  Entradas: [
    { name: "Guacamole de la casa", desc: "Aguacate, cebolla morada, cilantro y totopos recién hechos.", price: 145 },
    { name: "Queso fundido al carbón", desc: "Queso Oaxaca con chorizo y tortillas de harina.", price: 165 },
    { name: "Sopa de tortilla", desc: "Caldillo de jitomate, chile pasilla, crema y aguacate.", price: 120 },
  ],
  "Platos fuertes": [
    { name: "Arrachera a la brasa", desc: "300 g al carbón, papas cambray y salsa de molcajete.", price: 385 },
    { name: "Pollo al achiote", desc: "Marinado 24 horas, arroz rojo y plátano macho.", price: 265 },
    { name: "Pescado zarandeado", desc: "Estilo Nayarit, ensalada fresca y tortillas a mano.", price: 340 },
    { name: "Enchiladas verdes", desc: "Pollo, queso cotija y crema de rancho.", price: 195 },
  ],
  Postres: [
    { name: "Flan de cajeta", desc: "Receta de la abuela, con nuez garapiñada.", price: 95 },
    { name: "Pastel de elote", desc: "Servido tibio con helado de vainilla.", price: 110 },
    { name: "Café de olla", desc: "Con piloncillo y canela.", price: 55 },
  ],
};

function DemoRestaurante({ back }: { back: () => void }) {
  const [cat, setCat] = useState("Platos fuertes");
  const [done, setDone] = useState<string | null>(null);
  const [form, setForm] = useState({ nombre: "", fecha: "", hora: "19:00", personas: "2" });
  return (
    <div className="animate-rise bg-[#faf3e7] text-[#2b140d]">
      <DemoBar back={back} name="Casa Brasa" dark />
      <section className="bg-[#2b140d] text-[#faf3e7]">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pt-20">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[.25em] text-[#e07a3f]"><Flame size={16} /> Cocina al carbón · desde 2015</p>
          <h1 className="font-serif-d mt-4 text-[clamp(2.8rem,9vw,6rem)] font-semibold leading-none">Casa Brasa</h1>
          <p className="mt-4 max-w-xl text-lg text-[#faf3e7]/75">Sabores de leña y carbón en el corazón de la ciudad. Reserva tu mesa y deja que el fuego haga lo suyo.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#reserva" className="btn-press rounded-full bg-[#e07a3f] px-6 py-3.5 font-bold text-white shadow-xl shadow-black/30">Reservar mesa</a>
            <a href="#menu" className="btn-press rounded-full border border-[#faf3e7]/40 px-6 py-3.5 font-bold hover:bg-white/5">Ver el menú</a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-3 text-center sm:max-w-lg">
            {[["4.9", "calificación"], ["+40", "platillos"], ["7 días", "a la semana"]].map(([a, b]) => (
              <div key={b} className="rounded-2xl bg-white/5 px-2 py-4"><p className="font-serif-d text-2xl font-semibold text-[#e07a3f]">{a}</p><p className="text-xs text-[#faf3e7]/60">{b}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h2 className="font-serif-d text-center text-4xl font-semibold">Nuestro menú</h2>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {Object.keys(MENU).map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)}
              className={`btn-press rounded-full px-5 py-2.5 text-sm font-bold ${cat === c ? "bg-[#2b140d] text-[#faf3e7] shadow-lg" : "bg-white text-[#2b140d] ring-1 ring-black/10 hover:ring-[#e07a3f]/60"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-8 space-y-5">
          {MENU[cat].map((d) => (
            <div key={d.name} className="-mx-3 flex items-baseline gap-3 rounded-2xl px-3 py-2.5 transition duration-200 hover:bg-white hover:shadow-md">
              <div className="min-w-0">
                <h3 className="font-serif-d text-xl font-semibold">{d.name}</h3>
                <p className="text-sm text-[#2b140d]/60">{d.desc}</p>
              </div>
              <span className="flex-1 border-b border-dotted border-[#2b140d]/30" />
              <span className="font-serif-d text-xl font-semibold text-[#c25e28]">{money(d.price)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <h2 className="font-serif-d text-4xl font-semibold">Especialidades de la casa</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Flame, t: "La brasa", d: "Carbón de mezquite y leña de encino, todos los días desde el mediodía.", bg: "#e07a3f" },
            { icon: Leaf, t: "Ingredientes locales", d: "Verduras del mercado y tortillas hechas a mano al momento.", bg: "#5c7a3a" },
            { icon: UtensilsCrossed, t: "Para compartir", d: "Parrilladas familiares y eventos privados hasta 60 personas.", bg: "#8a4b2a" },
          ].map((s) => (
            <article key={s.t} className="card-lift rounded-3xl p-7 text-white" style={{ background: s.bg }}>
              <s.icon size={30} /><h3 className="font-serif-d mt-4 text-2xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/85">{s.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="reserva" className="bg-[#2b140d] text-[#faf3e7]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-serif-d text-4xl font-semibold">Reserva tu mesa</h2>
            <div className="mt-6 space-y-3 text-[#faf3e7]/80">
              <p className="flex items-center gap-2.5"><MapPin size={18} className="text-[#e07a3f]" /> Calle de ejemplo 123, Centro</p>
              <p className="flex items-center gap-2.5"><Clock size={18} className="text-[#e07a3f]" /> Lun a dom · 13:00 a 23:00</p>
              <p className="flex items-center gap-2.5"><Phone size={18} className="text-[#e07a3f]" /> (000) 000 0000</p>
            </div>
          </div>
          {done ? (
            <div className="rounded-3xl bg-[#faf3e7] p-7 text-[#2b140d]">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#5c7a3a] text-white"><Check size={22} /></span>
              <h3 className="font-serif-d mt-4 text-2xl font-semibold">¡Mesa apartada, {done}!</h3>
              <p className="mt-2 text-sm text-[#2b140d]/70">Te esperamos el {form.fecha || "día elegido"} a las {form.hora} para {form.personas} personas. (Confirmación de demostración)</p>
              <button type="button" onClick={() => setDone(null)} className="mt-5 rounded-full bg-[#2b140d] px-5 py-2.5 text-sm font-bold text-white">Hacer otra reserva</button>
            </div>
          ) : (
            <form className="rounded-3xl bg-[#faf3e7] p-7 text-[#2b140d]" onSubmit={(e) => { e.preventDefault(); setDone(form.nombre.trim() || "invitado"); }}>
              <label className="block text-sm font-bold">Tu nombre<input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Ej. María López" className={inputCls} /></label>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="block text-sm font-bold">Fecha<input required type="date" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} className={inputCls} /></label>
                <label className="block text-sm font-bold">Hora
                  <select value={form.hora} onChange={(e) => setForm({ ...form, hora: e.target.value })} className={inputCls}>
                    {["13:00", "15:00", "18:00", "19:00", "20:00", "21:00"].map((h) => <option key={h}>{h}</option>)}
                  </select></label>
                <label className="block text-sm font-bold">Personas
                  <select value={form.personas} onChange={(e) => setForm({ ...form, personas: e.target.value })} className={inputCls}>
                    {["1", "2", "3", "4", "5", "6+"].map((h) => <option key={h}>{h}</option>)}
                  </select></label>
              </div>
              <button type="submit" className="mt-5 w-full rounded-full bg-[#e07a3f] py-3.5 font-bold text-white">Confirmar reserva</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================ DENTAL ============================ */

const TESTIMONIOS = [
  { text: "Me daba miedo ir al dentista y aquí ni sentí la anestesia. La explicación de cada paso me dio mucha confianza.", name: "Paciente de ejemplo · Limpieza" },
  { text: "Agendé mi cita desde el celular en la noche y al día siguiente ya estaba en el sillón. Súper práctico.", name: "Paciente de ejemplo · Ortodoncia" },
  { text: "Precios claros desde la primera visita, sin sorpresas. Mi blanqueamiento quedó increíble.", name: "Paciente de ejemplo · Blanqueamiento" },
];
function DemoDental({ back }: { back: () => void }) {
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState<string | null>(null);
  const [form, setForm] = useState({ nombre: "", servicio: "Limpieza dental", fecha: "" });
  const servicios = [
    { t: "Limpieza dental", d: "Retiro de sarro y pulido para una sonrisa sana.", p: 650 },
    { t: "Ortodoncia", d: "Brackets y alineadores con plan de pagos mensual.", p: 12000 },
    { t: "Implantes", d: "Recupera tu mordida con tecnología de última generación.", p: 18000 },
    { t: "Blanqueamiento", d: "Hasta 4 tonos más blanco en una sola sesión.", p: 2900 },
    { t: "Endodoncia", d: "Tratamiento de conducto sin dolor, en una cita.", p: 4200 },
    { t: "Odontopediatría", d: "Atención amable y paciente para los más pequeños.", p: 550 },
  ];
  const doctores = [
    { n: "Dra. Nombre Ejemplo", e: "Ortodoncia · 10 años de experiencia", i: "NE" },
    { n: "Dr. Nombre Ejemplo", e: "Implantología · Cirugía oral", i: "NE" },
    { n: "Dra. Nombre Ejemplo", e: "Odontopediatría · Estética dental", i: "NE" },
  ];
  return (
    <div className="animate-rise bg-[#f4faf9] text-[#123a3f]">
      <DemoBar back={back} name="Alba Dental" />
      <section className="bg-gradient-to-br from-[#0e7c86] to-[#14a3a0] text-white">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold"><ShieldCheck size={16} /> Primera valoración sin costo</p>
          <h1 className="mt-5 max-w-2xl text-[clamp(2.4rem,7vw,4.2rem)] font-extrabold leading-[1.05] tracking-tight">Alba Dental: tu sonrisa, en buenas manos</h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">Tratamientos sin dolor, precios claros y citas el mismo día. Agenda en menos de un minuto.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#cita" className="btn-press rounded-full bg-white px-6 py-3.5 font-bold text-[#0e7c86] shadow-xl shadow-black/15">Agendar cita</a>
            <a href="#servicios-dental" className="btn-press rounded-full border border-white/50 px-6 py-3.5 font-bold hover:bg-white/10">Ver servicios y precios</a>
          </div>
          <p className="mt-6 flex items-center gap-1.5 text-sm font-semibold">
            {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} className="fill-[#ffd166] text-[#ffd166]" />)} 4.9 · más de 800 pacientes felices
          </p>
        </div>
      </section>

      <section id="servicios-dental" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Servicios y precios</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s) => (
            <article key={s.t} className="card-lift rounded-3xl bg-white p-6 hover:ring-[#0e7c86]/30">
              <h3 className="text-lg font-bold">{s.t}</h3>
              <p className="mt-1.5 text-sm text-[#123a3f]/65">{s.d}</p>
              <p className="mt-4 text-sm text-[#123a3f]/55">desde <span className="text-xl font-extrabold text-[#0e7c86]">{money(s.p)}</span></p>
              <button type="button" onClick={() => { setForm({ ...form, servicio: s.t }); setDone(null); scrollToId("cita"); }}
                className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#0e7c86]">Agendar este servicio <ArrowRight size={15} /></button>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#e6f4f1]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight">Conoce a tu equipo</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {doctores.map((d, i) => (
              <article key={i} className="rounded-3xl bg-white p-6 text-center shadow-sm">
                <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-[#0e7c86] to-[#14a3a0] text-xl font-extrabold text-white">{d.i}</span>
                <h3 className="mt-4 font-bold">{d.n}</h3>
                <p className="mt-1 text-sm text-[#123a3f]/60">{d.e}</p>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-2xl rounded-3xl bg-white p-7 text-center shadow-sm">
            <div className="flex justify-center gap-1">{[1, 2, 3, 4, 5].map((s) => <Star key={s} size={17} className="fill-[#ffd166] text-[#ffd166]" />)}</div>
            <p className="mt-4 text-lg leading-relaxed">“{TESTIMONIOS[idx].text}”</p>
            <p className="mt-3 text-sm font-semibold text-[#123a3f]/55">{TESTIMONIOS[idx].name}</p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button type="button" aria-label="Testimonio anterior" onClick={() => setIdx((idx + TESTIMONIOS.length - 1) % TESTIMONIOS.length)} className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-black/10"><ChevronLeft size={18} /></button>
              <span className="text-sm font-semibold text-[#123a3f]/50">{idx + 1} / {TESTIMONIOS.length}</span>
              <button type="button" aria-label="Testimonio siguiente" onClick={() => setIdx((idx + 1) % TESTIMONIOS.length)} className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-black/10"><ChevronRight size={18} /></button>
            </div>
          </div>
        </div>
      </section>

      <section id="cita" className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Agenda tu cita</h2>
          <div className="mt-6 space-y-3 text-[#123a3f]/75">
            <p className="flex items-center gap-2.5"><MapPin size={18} className="text-[#0e7c86]" /> Av. de ejemplo 456, Col. Centro</p>
            <p className="flex items-center gap-2.5"><Clock size={18} className="text-[#0e7c86]" /> Lun a sáb · 9:00 a 20:00</p>
            <p className="flex items-center gap-2.5"><Phone size={18} className="text-[#0e7c86]" /> (000) 000 0000</p>
          </div>
        </div>
        {done ? (
          <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0e7c86] text-white"><Check size={22} /></span>
            <h3 className="mt-4 text-2xl font-extrabold">¡Cita agendada, {done}!</h3>
            <p className="mt-2 text-sm text-[#123a3f]/70">{form.servicio} · {form.fecha || "fecha por confirmar"}. Te enviaremos un recordatorio. (Confirmación de demostración)</p>
            <button type="button" onClick={() => setDone(null)} className="mt-5 rounded-full bg-[#0e7c86] px-5 py-2.5 text-sm font-bold text-white">Agendar otra cita</button>
          </div>
        ) : (
          <form className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5" onSubmit={(e) => { e.preventDefault(); setDone(form.nombre.trim() || "paciente"); }}>
            <label className="block text-sm font-bold">Tu nombre<input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Ej. Juan Pérez" className={inputCls} /></label>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block text-sm font-bold">Servicio
                <select value={form.servicio} onChange={(e) => setForm({ ...form, servicio: e.target.value })} className={inputCls}>
                  {servicios.map((s) => <option key={s.t}>{s.t}</option>)}
                </select></label>
              <label className="block text-sm font-bold">Fecha<input required type="date" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} className={inputCls} /></label>
            </div>
            <button type="submit" className="mt-5 w-full rounded-full bg-[#0e7c86] py-3.5 font-bold text-white">Confirmar cita</button>
          </form>
        )}
      </section>
    </div>
  );
}
