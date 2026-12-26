import { useEffect, useMemo, useState } from "react";
import {
  PawPrint, Phone, Menu, X, CalendarCheck, Clock, Heart, ShieldCheck,
  Sparkles, MapPin, Check, ChevronRight,
} from "lucide-react";
import heroImg from "./assets/8f7c289426a27a03-image_dc0b1a179999.webp";
import perrosImg from "./assets/f8deb5d695e71cf7-image_adb0a453d3a6.webp";
import gatosImg from "./assets/845e7ed3a69f01e9-image_b3e9fc2b8376.webp";
import vacunasImg from "./assets/b209c18b55122d05-image_ea4b0a8b083c.webp";
import nutricionImg from "./assets/b937dccd33d751c0-image_8120aa32d38d.webp";

/* ---------- records API ---------- */
type Cita = {
  id: string;
  value: { dueno: string; mascota: string; tipo: string; servicio: string; fecha: string; hora: string; telefono: string };
};

async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(json.error || "No se pudo completar la acción");
  return json.data;
}

const SERVICIOS = [
  {
    id: "perros", img: perrosImg, alt: "Perro en consulta veterinaria",
    titulo: "Consulta para perros",
    texto: "Revisión completa de hocico a cola: peso, corazón, dientes y piel, con tiempo para resolver todas tus dudas.",
    pos: "50% 35%",
  },
  {
    id: "gatos", img: gatosImg, alt: "Gato atendido con suavidad en la clínica",
    titulo: "Consulta para gatos",
    texto: "Manejo suave, sin prisas y en un espacio tranquilo, pensado para que tu felino se sienta seguro.",
    pos: "50% 35%",
  },
  {
    id: "vacunas", img: vacunasImg, alt: "Vacunación y cuidado preventivo de una mascota",
    titulo: "Vacunas y desparasitación",
    texto: "Esquema al día según su edad y estilo de vida, con recordatorio para que nunca se te pase una dosis.",
    pos: "50% 40%",
  },
  {
    id: "nutricion", img: nutricionImg, alt: "Control de peso y nutrición de una mascota",
    titulo: "Control y nutrición",
    texto: "Peso ideal y alimentación a su medida, con un plan sencillo que sí puedes seguir en casa.",
    pos: "50% 35%",
  },
];

const SLIDES = [
  {
    tituloA: "Cuidamos a tu",
    destacada: "mejor amigo",
    tituloB: "como en casa",
    texto: "Consultas, vacunas y mucho cariño para perros y gatos. Sin estrés, sin prisas y con un trato cercano que se nota desde la puerta.",
  },
  {
    tituloA: "Revisiones sin",
    destacada: "miedo",
    tituloB: "y con premios",
    texto: "Explicamos cada paso con calma y dejamos que tu mascota explore a su ritmo. Venir al veterinario también puede ser un buen plan.",
  },
  {
    tituloA: "Su salud al día,",
    destacada: "todo el año",
    tituloB: "",
    texto: "Vacunas, desparasitación y controles de peso programados a tiempo, para que solo te preocupes de jugar con él.",
  },
];

const HORAS = ["9:00", "10:00", "11:00", "12:00", "13:00", "16:00", "17:00", "18:00"];

function Paw({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return <PawPrint className={className} style={style} aria-hidden />;
}

function PawsDecor() {
  const paws = [
    { top: "6%", left: "38%", s: 44, r: 24, o: 0.16 },
    { top: "16%", left: "6%", s: 30, r: -18, o: 0.14 },
    { top: "62%", left: "44%", s: 26, r: 40, o: 0.12 },
    { top: "84%", left: "12%", s: 52, r: -30, o: 0.13 },
    { top: "4%", left: "88%", s: 34, r: 18, o: 0.15 },
    { top: "78%", left: "92%", s: 28, r: -12, o: 0.12 },
    { top: "38%", left: "52%", s: 20, r: 55, o: 0.1 },
    { top: "90%", left: "55%", s: 24, r: 10, o: 0.11 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {paws.map((p, i) => (
        <Paw key={i} className="absolute text-white" style={{ top: p.top, left: p.left, width: p.s, height: p.s, opacity: p.o, transform: `rotate(${p.r}deg)` }} />
      ))}
    </div>
  );
}

function SocialLinks() {
  const links = [
    {
      label: "Instagram",
      href: "https://www.instagram.com/",
      icon: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" /></>,
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/",
      icon: <path fill="currentColor" d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V10H7.5v3h2.7v8z" />,
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/",
      icon: <><path fill="currentColor" d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8Z" /><path fill="var(--navy)" className="group-hover:fill-[var(--sun)]" d="m10 15.5 5.5-3.5L10 8.5z" /></>,
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/0000000000",
      icon: <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.2 0-.4.1-.5l.4-.5.2-.4c.1-.1 0-.3 0-.4L9.9 8c-.2-.4-.4-.4-.5-.4H9c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2s.9 2.5 1 2.7a9.3 9.3 0 0 0 3.6 3.1c1.8.8 2.2.7 2.6.7.4-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.2-1.2 0-.1-.1-.1-.3-.2Z" />,
    },
  ];

  return (
    <nav aria-label="Redes sociales" className="relative z-10 ml-4 mt-4 flex w-fit flex-col items-center gap-2 lg:absolute lg:left-4 lg:top-1/2 lg:ml-0 lg:mt-0 lg:-translate-y-1/2 lg:gap-4">
      <span className="hidden h-12 w-0.5 rounded bg-white/50 lg:block" aria-hidden="true" />
      {links.map(({ label, href, icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (abre en una pestaña nueva)`} className="group grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-[var(--navy)] text-white transition duration-200 hover:scale-105 hover:bg-[var(--sun)] hover:text-[var(--navy)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icon}</svg>
        </a>
      ))}
      <span className="hidden h-12 w-0.5 rounded bg-white/50 lg:block" aria-hidden="true" />
    </nav>
  );
}

export default function App() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [booking, setBooking] = useState<string | null>(null); // servicio preseleccionado o ""
  const [citas, setCitas] = useState<Cita[]>([]);
  const [form, setForm] = useState({ dueno: "", mascota: "", tipo: "Perro", servicio: "Consulta para perros", fecha: "", hora: "", telefono: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<null | typeof form>(null);

  const loadCitas = async () => {
    try {
      const data = await api("records.list", { collection: "citas" });
      setCitas((data?.records ?? []) as Cita[]);
    } catch {
      /* la vista previa puede no tener backend; la página sigue funcionando */
    }
  };
  useEffect(() => { loadCitas(); }, []);

  const ocupadas = useMemo(
    () => new Set(citas.filter((c) => c.value?.fecha === form.fecha).map((c) => c.value?.hora)),
    [citas, form.fecha]
  );

  const openBooking = (servicio = "") => {
    setError(""); setDone(null);
    setForm((f) => ({ ...f, servicio: servicio || f.servicio, hora: "" }));
    setBooking(servicio);
    setMenuOpen(false);
    loadCitas();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.dueno.trim() || !form.mascota.trim() || !form.fecha || !form.hora || !form.telefono.trim()) {
      setError("Completa todos los campos y elige una hora para tu cita.");
      return;
    }
    setSaving(true); setError("");
    try {
      await api("records.create", {
        collection: "citas",
        value: { ...form, dueno: form.dueno.trim(), mascota: form.mascota.trim(), telefono: form.telefono.trim() },
        idempotency_key: `cita-${form.telefono.trim()}-${form.fecha}-${form.hora}-${form.mascota.trim().toLowerCase()}`,
      });
      await loadCitas();
      setDone({ ...form });
    } catch (err) {
      setError(err instanceof Error ? err.message : "No pudimos guardar tu cita. Inténtalo de nuevo.");
    } finally {
      setSaving(false);
    }
  };

  const s = SLIDES[slide];
  const nav = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
  ];
  const inputCls = "w-full rounded-2xl border-2 border-[#d7e6ec] bg-white px-4 py-2.5 font-semibold text-[var(--ink)] placeholder:font-semibold placeholder:text-[#9db4bf]";

  return (
    <div
      data-safe-area-inset-root
      className="min-h-screen overflow-x-clip bg-[var(--turq)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      {/* ---------- Header ---------- */}
      <header
        data-safe-area-sticky-top
        className="sticky z-40 bg-[var(--turq)]/95 backdrop-blur"
        style={{ top: "var(--safe-area-inset-top)" }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-8">
          <a href="#inicio" className="paw-wiggle flex items-center gap-2 text-white">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--navy)] text-white ring-2 ring-dashed ring-white/70 ring-offset-2 ring-offset-[var(--turq)]">
              <PawPrint className="h-6 w-6" />
            </span>
            <span className="font-display text-2xl font-extrabold leading-none">
              Patitas<br className="sm:hidden" /> Felices
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-7 md:flex" aria-label="Menú principal">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="font-display text-lg font-bold text-white/90 transition hover:text-white hover:underline hover:decoration-wavy hover:underline-offset-4">
                {n.label}
              </a>
            ))}
          </nav>

          <button
            onClick={() => openBooking()}
            className="btn-pop ml-auto flex items-center gap-2 rounded-full bg-[var(--navy)] px-5 py-2.5 font-display text-base font-bold text-white outline-dashed outline-2 outline-offset-4 outline-white/80 md:ml-0"
          >
            <CalendarCheck className="h-5 w-5" /> Agendar cita
          </button>
          <button
            className="grid h-11 w-11 place-items-center rounded-full bg-white/20 text-white md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mx-4 mb-4 grid gap-1 rounded-3xl bg-[var(--navy)] p-3 md:hidden" aria-label="Menú móvil">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="rounded-2xl px-4 py-2.5 font-display text-lg font-bold text-white hover:bg-white/10">
                {n.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* ---------- Hero ---------- */}
      <section id="inicio" className="relative overflow-hidden">
        <PawsDecor />
        <SocialLinks />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-8 sm:px-8 lg:min-h-[calc(100dvh-9rem)] lg:grid-cols-2 lg:pl-24">
          <div className="text-center lg:text-left">
            <h1 className="font-display text-[clamp(2.6rem,7.5vw,4.6rem)] font-extrabold leading-[1.04] text-white">
              {s.tituloA}{" "}
              <span className="relative inline-block whitespace-nowrap text-[var(--navy)]">
                {s.destacada}
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                  <path d="M3 9 Q 50 2 100 7 T 197 5" fill="none" stroke="var(--sun)" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 10" />
                </svg>
              </span>{" "}
              {s.tituloB}
            </h1>
            <p className="mx-auto mt-6 max-w-md text-lg font-semibold leading-relaxed text-white/95 lg:mx-0">{s.texto}</p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <button
                onClick={() => openBooking()}
                className="btn-pop rounded-full bg-[var(--navy)] px-8 py-4 font-display text-xl font-bold text-white outline-dashed outline-2 outline-offset-4 outline-white"
              >
                Reservar consulta
              </button>
              <a href="#servicios" className="btn-pop flex items-center gap-1 rounded-full bg-white px-6 py-4 font-display text-lg font-bold text-[var(--navy)]">
                Ver servicios <ChevronRight className="h-5 w-5" />
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center gap-2.5 lg:justify-start" role="tablist" aria-label="Mensajes destacados">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={slide === i}
                  aria-label={`Mensaje ${i + 1}`}
                  onClick={() => setSlide(i)}
                  className={`h-3 rounded-full transition-all ${slide === i ? "w-9 bg-[var(--navy)]" : "w-3 bg-white/60 hover:bg-white"}`}
                />
              ))}
            </div>
          </div>

          {/* imagen en blob */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="blob-2 absolute -inset-3 rotate-3 bg-white sm:-inset-4" aria-hidden />
            <div className="blob absolute -inset-3 -rotate-2 bg-[var(--navy)] sm:-inset-4" aria-hidden />
            <img
              src={heroImg}
              alt="Perro y gato felices atendidos en la clínica Patitas Felices"
              className="blob relative aspect-[4/4.4] w-full object-cover sm:aspect-[4/3.6]"
              style={{ objectPosition: "50% 30%" }}
            />
            <a
              href="tel:1230001"
              className="floaty absolute -bottom-6 left-0 flex h-36 w-36 flex-col items-center justify-center gap-1 rounded-full bg-[var(--navy)] p-4 text-center text-white shadow-2xl ring-4 ring-dashed ring-white/60 sm:-left-8 sm:h-40 sm:w-40"
            >
              <Phone className="h-6 w-6 text-[var(--sun)]" />
              <span className="font-display text-sm font-bold leading-tight">¿Necesitas ayuda?</span>
              <span className="text-xs font-bold text-white/85">Llámanos gratis</span>
              <span className="font-display text-xl font-extrabold leading-none">123 0001</span>
            </a>
            <span className="absolute -right-2 top-6 grid h-14 w-14 rotate-12 place-items-center rounded-full bg-[var(--sun)] text-[var(--navy)] shadow-lg sm:right-4" aria-hidden>
              <PawPrint className="h-8 w-8" />
            </span>
          </div>
        </div>

        {/* ola hacia servicios */}
        <svg className="relative block w-full text-[var(--cream)]" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden>
          <path d="M0 45 Q 240 5 480 35 T 960 35 T 1440 25 V70 H0 Z" fill="currentColor" />
        </svg>
      </section>

      {/* ---------- Servicios ---------- */}
      <section id="servicios" className="relative bg-[var(--cream)]">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-8">
          <p className="text-center font-display text-sm font-extrabold tracking-[0.3em] text-[var(--turq-deep)]">NUESTROS SERVICIOS</p>
          <h2 className="mx-auto mt-2 max-w-2xl text-center font-display text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-tight text-[var(--navy)]">
            Todo para que estén sanos y felices
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {SERVICIOS.map((sv, i) => (
              <article
                key={sv.id}
                className={`card-lift overflow-hidden rounded-[2rem] bg-white shadow-[0_16px_34px_-18px_rgba(7,59,92,.35)] ${i % 2 ? "sm:translate-y-5" : ""}`}
              >
                <div className="relative">
                  <img src={sv.img} alt={sv.alt} className="h-52 w-full object-cover" style={{ objectPosition: sv.pos }} />
                  <span className="absolute -bottom-5 left-5 grid h-11 w-11 place-items-center rounded-full bg-[var(--turq)] text-white ring-4 ring-white" aria-hidden>
                    <PawPrint className="h-6 w-6" />
                  </span>
                </div>
                <div className="px-6 pb-6 pt-8">
                  <h3 className="font-display text-[1.45rem] font-bold leading-snug text-[var(--navy)]">{sv.titulo}</h3>
                  <p className="mt-2 font-semibold leading-relaxed text-[var(--muted)]">{sv.texto}</p>
                  <button
                    onClick={() => openBooking(sv.titulo)}
                    className="mt-4 flex items-center gap-1 font-display text-lg font-bold text-[var(--turq-deep)] transition hover:gap-2.5 hover:text-[var(--navy)]"
                  >
                    Reservar <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Nosotros ---------- */}
      <section id="nosotros" className="relative overflow-hidden bg-[var(--cream)] pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="font-display text-sm font-extrabold tracking-[0.3em] text-[var(--turq-deep)]">NOSOTROS</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,5vw,3rem)] font-extrabold leading-tight text-[var(--navy)]">
              Una clínica pequeña, con el corazón grande
            </h2>
            <p className="mt-4 max-w-lg text-lg font-semibold leading-relaxed text-[var(--muted)]">
              Somos veterinarios y auxiliares que convivimos con perros y gatos en casa. Por eso tratamos a cada
              paciente por su nombre, explicamos todo sin tecnicismos y nunca tenemos prisa por terminar la consulta.
            </p>
            <button
              onClick={() => openBooking()}
              className="btn-pop mt-7 rounded-full bg-[var(--turq)] px-7 py-3.5 font-display text-lg font-bold text-white outline-dashed outline-2 outline-offset-4 outline-[var(--turq)]"
            >
              Conócenos en tu primera visita
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { Icon: Heart, titulo: "Trato cercano", texto: "Mismo equipo en cada visita, para que tu mascota nos reconozca y confíe." },
              { Icon: ShieldCheck, titulo: "Prevención primero", texto: "Detectar a tiempo es la mejor medicina: controles y vacunas siempre al día." },
              { Icon: Sparkles, titulo: "Sin estrés", texto: "Salas tranquilas, feromonas y premios. Nada de forcejeos innecesarios." },
            ].map(({ Icon, titulo, texto }, i) => (
              <div key={titulo} className={`card-lift rounded-[1.8rem] p-6 text-white ${i === 1 ? "bg-[var(--navy)] sm:translate-y-4" : "bg-[var(--turq)]"}`}>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white/20" aria-hidden>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold">{titulo}</h3>
                <p className="mt-1.5 font-semibold leading-relaxed text-white/90">{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA final ---------- */}
      <section id="contacto" className="relative overflow-hidden bg-[var(--turq)]">
        <PawsDecor />
        <svg className="relative block w-full rotate-180 text-[var(--cream)]" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden>
          <path d="M0 45 Q 240 5 480 35 T 960 35 T 1440 25 V70 H0 Z" fill="currentColor" />
        </svg>
        <div className="relative mx-auto max-w-4xl px-4 pb-20 pt-10 text-center sm:px-8">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-[var(--turq-deep)]" aria-hidden>
            <PawPrint className="h-9 w-9" />
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.1rem,6vw,3.6rem)] font-extrabold leading-tight text-white">
            ¿Tu mascota necesita revisión?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg font-semibold text-white/95">
            Agenda en menos de un minuto o llámanos y te buscamos el mejor hueco. Atendemos de lunes a sábado.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => openBooking()}
              className="btn-pop rounded-full bg-[var(--navy)] px-8 py-4 font-display text-xl font-bold text-white outline-dashed outline-2 outline-offset-4 outline-white"
            >
              Agendar cita
            </button>
            <a href="tel:1230001" className="btn-pop flex items-center gap-2 rounded-full bg-white px-7 py-4 font-display text-xl font-bold text-[var(--navy)]">
              <Phone className="h-5 w-5" /> 123 0001
            </a>
          </div>
          <p className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 font-bold text-white/90">
            <span className="flex items-center gap-1.5"><Clock className="h-5 w-5" /> Lun a Sáb · 9:00 a 19:00</span>
            <span className="flex items-center gap-1.5"><MapPin className="h-5 w-5" /> Calle de las Huellas 12</span>
          </p>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="bg-[var(--navy)] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-4 px-4 py-8 sm:px-8">
          <a href="#inicio" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--turq)]" aria-hidden>
              <PawPrint className="h-6 w-6" />
            </span>
            <span className="font-display text-xl font-extrabold">Patitas Felices</span>
          </a>
          <nav className="flex flex-wrap gap-x-6 gap-y-1" aria-label="Menú del pie de página">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="font-display font-bold text-white/85 hover:text-white">{n.label}</a>
            ))}
          </nav>
          <p className="ml-auto flex items-center gap-1.5 font-bold text-white/85">
            <Clock className="h-5 w-5" /> Lun a Sáb · 9:00 a 19:00
          </p>
        </div>
      </footer>

      {/* ---------- Modal de reserva ---------- */}
      {booking !== null && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--navy)]/70 px-4 pb-8 pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm">
          <div className="flex min-h-full items-center justify-center">
            <div className="relative w-full max-w-lg rounded-[2rem] bg-[var(--cream)] p-6 shadow-2xl sm:p-8" role="dialog" aria-modal="true" aria-label="Agendar cita">
              <button
                onClick={() => setBooking(null)}
                aria-label="Cerrar"
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[var(--navy)] text-white transition hover:rotate-90"
              >
                <X className="h-5 w-5" />
              </button>

              {done ? (
                <div className="py-4 text-center">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[var(--turq)] text-white ring-4 ring-dashed ring-[var(--turq)]/50 ring-offset-4 ring-offset-[var(--cream)]" aria-hidden>
                    <Check className="h-10 w-10" />
                  </span>
                  <h2 className="mt-6 font-display text-3xl font-extrabold text-[var(--navy)]">¡Cita reservada!</h2>
                  <p className="mx-auto mt-3 max-w-sm text-lg font-semibold text-[var(--muted)]">
                    Te esperamos con <strong className="text-[var(--navy)] [overflow-wrap:anywhere]">{done.mascota}</strong> para{" "}
                    {done.servicio.toLowerCase()} el{" "}
                    <strong className="text-[var(--navy)]">
                      {new Date(done.fecha + "T12:00:00").toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}
                    </strong>{" "}
                    a las <strong className="text-[var(--navy)]">{done.hora}</strong>.
                  </p>
                  <button
                    onClick={() => setBooking(null)}
                    className="btn-pop mt-7 rounded-full bg-[var(--navy)] px-8 py-3.5 font-display text-lg font-bold text-white outline-dashed outline-2 outline-offset-4 outline-[var(--navy)]/50"
                  >
                    ¡Perfecto!
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--turq)] text-white" aria-hidden>
                      <PawPrint className="h-7 w-7" />
                    </span>
                    <h2 className="font-display text-3xl font-extrabold leading-none text-[var(--navy)]">Agendar cita</h2>
                  </div>

                  <form onSubmit={submit} className="mt-6 grid gap-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="grid gap-1.5 font-display font-bold text-[var(--navy)]">
                        Tu nombre
                        <input className={inputCls} value={form.dueno} onChange={(e) => setForm({ ...form, dueno: e.target.value })} placeholder="Ej. Marta" autoComplete="name" />
                      </label>
                      <label className="grid gap-1.5 font-display font-bold text-[var(--navy)]">
                        Nombre de tu mascota
                        <input className={inputCls} value={form.mascota} onChange={(e) => setForm({ ...form, mascota: e.target.value })} placeholder="Ej. Rocky" />
                      </label>
                    </div>

                    <div>
                      <span className="font-display font-bold text-[var(--navy)]">Es un…</span>
                      <div className="mt-1.5 grid grid-cols-2 gap-3">
                        {["Perro", "Gato"].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setForm({ ...form, tipo: t })}
                            aria-pressed={form.tipo === t}
                            className={`flex items-center justify-center gap-2 rounded-2xl border-2 py-2.5 font-display text-lg font-bold transition ${
                              form.tipo === t ? "border-[var(--turq)] bg-[var(--turq)] text-white" : "border-[#d7e6ec] bg-white text-[var(--muted)] hover:border-[var(--turq)]"
                            }`}
                          >
                            <PawPrint className="h-5 w-5" /> {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="grid gap-1.5 font-display font-bold text-[var(--navy)]">
                      Servicio
                      <select className={inputCls} value={form.servicio} onChange={(e) => setForm({ ...form, servicio: e.target.value })}>
                        {SERVICIOS.map((sv) => (
                          <option key={sv.id} value={sv.titulo}>{sv.titulo}</option>
                        ))}
                        <option value="Otra consulta">Otra consulta</option>
                      </select>
                    </label>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="grid gap-1.5 font-display font-bold text-[var(--navy)]">
                        Día
                        <input
                          type="date"
                          className={inputCls}
                          value={form.fecha}
                          min={new Date().toISOString().slice(0, 10)}
                          onChange={(e) => setForm({ ...form, fecha: e.target.value, hora: "" })}
                        />
                      </label>
                      <label className="grid gap-1.5 font-display font-bold text-[var(--navy)]">
                        Teléfono
                        <input className={inputCls} value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} placeholder="Ej. 600 123 456" autoComplete="tel" inputMode="tel" />
                      </label>
                    </div>

                    <div>
                      <span className="font-display font-bold text-[var(--navy)]">Hora {form.fecha ? "" : "(elige primero el día)"}</span>
                      <div className="mt-1.5 grid grid-cols-4 gap-2">
                        {HORAS.map((h) => {
                          const taken = !!form.fecha && ocupadas.has(h);
                          return (
                            <button
                              key={h}
                              type="button"
                              disabled={!form.fecha || taken}
                              onClick={() => setForm({ ...form, hora: h })}
                              aria-pressed={form.hora === h}
                              className={`rounded-xl border-2 py-2 font-display font-bold transition ${
                                form.hora === h
                                  ? "border-[var(--navy)] bg-[var(--navy)] text-white"
                                  : taken
                                    ? "cursor-not-allowed border-[#e3edf1] bg-[#eef4f6] text-[#b3c4cc] line-through"
                                    : "border-[#d7e6ec] bg-white text-[var(--ink)] hover:border-[var(--turq)] disabled:opacity-50"
                              }`}
                            >
                              {h}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {error && (
                      <p className="rounded-2xl bg-[#ffe3e0] px-4 py-3 font-bold text-[#9c2b1f]" role="alert">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={saving}
                      className="btn-pop mt-1 rounded-full bg-[var(--navy)] px-8 py-4 font-display text-xl font-bold text-white outline-dashed outline-2 outline-offset-4 outline-[var(--navy)]/50 disabled:opacity-60"
                    >
                      {saving ? "Reservando…" : "Confirmar cita"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
