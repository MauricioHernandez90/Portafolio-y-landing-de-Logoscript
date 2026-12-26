import { useEffect, useRef, useState } from "react";
import {
  CalendarCheck, ChevronDown, Clock, Gamepad2, Heart, MapPin, Menu, Phone,
  Sparkles, Star, Trophy, Users, X, Armchair, CheckCircle2,
} from "lucide-react";
import heroImg from "./assets/f5169ee69a85f0f4-image_a7eb62121c95.webp";
import revisionImg from "./assets/c1cbbc3a9b0168f3-image_9e76e1b8583d.webp";
import primerosImg from "./assets/b973dcd07002b7d2-image_652648f74cae.webp";
import limpiezaImg from "./assets/df3215659c8896ed-image_c649e71da1d2.webp";
import cariesImg from "./assets/dcfed288af1b9e31-image_86ff7464d395.webp";
import salaImg from "./assets/14062525bffa3a86-image_c02e29ee8cbd.webp";

type Cita = { nombre: string; tratamiento: string; dia: string; horario: string };
type RecordRow = { id: string; value: Cita };

async function api<T>(action: string, args: Record<string, unknown>): Promise<T> {
  const res = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const json = (await res.json().catch(() => ({}))) as { data?: T; error?: string };
  if (!res.ok || json.error) throw new Error(json.error || "No pudimos completar la solicitud.");
  return json.data as T;
}

function Tooth({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
      <path d="M32 8c-4.5-3.4-9.8-4.8-14.6-3.4C10 6.7 6 12.6 6.8 20.4c.5 4.7 2.4 8.6 3.8 13 .9 2.9 1.4 6 1.9 9.2.5 3.5 1 7.3 2 10.6.7 2.4 3.4 3.3 5.2 1.6 2.7-2.6 3.4-7.1 5.2-10.4 1.4-2.6 3.7-4.1 7.1-4.1s5.7 1.5 7.1 4.1c1.8 3.3 2.5 7.8 5.2 10.4 1.8 1.7 4.5.8 5.2-1.6 1-3.3 1.5-7.1 2-10.6.5-3.2 1-6.3 1.9-9.2 1.4-4.4 3.3-8.3 3.8-13C58 12.6 54 6.7 46.6 4.6 41.8 3.2 36.5 4.6 32 8Z" />
      <circle cx="24" cy="24" r="2.6" fill="#fff" />
      <circle cx="40" cy="24" r="2.6" fill="#fff" />
      <path d="M25 32c2 2.6 4.4 3.9 7 3.9s5-1.3 7-3.9" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function SocialLinks() {
  const links = [
    {
      label: "Visitar Instagram",
      href: "https://www.instagram.com/",
      icon: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" /></>,
    },
    {
      label: "Visitar Facebook",
      href: "https://www.facebook.com/",
      icon: <path fill="currentColor" d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V10H7.5v3h2.7v8z" />,
    },
    {
      label: "Visitar TikTok",
      href: "https://www.tiktok.com/",
      icon: <path fill="currentColor" d="M15.7 3c.2 1.8 1.2 3 3.1 3.1v3a7.1 7.1 0 0 1-3.1-.9v6.2c0 3.2-2.1 5.2-5 5.2a5 5 0 0 1 0-10c.3 0 .6 0 .9.1v3.2a2 2 0 1 0 1 1.7V3h3.1Z" />,
    },
    {
      label: "Contactar por WhatsApp",
      href: "https://wa.me/0000000000",
      icon: <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.2 0-.4.1-.5l.4-.5.2-.4c.1-.1 0-.3 0-.4L9.9 8c-.2-.4-.4-.4-.5-.4H9c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2s.9 2.5 1 2.7a9.3 9.3 0 0 0 3.6 3.1c1.8.8 2.2.7 2.6.7.4-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.2-1.2 0-.1-.1-.1-.3-.2Z" />,
    },
  ];

  return (
    <nav className="social-links" aria-label="Redes sociales">
      {links.map(({ label, href, icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="social-links__button">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icon}</svg>
        </a>
      ))}
    </nav>
  );
}

const tratamientos = [
  {
    img: revisionImg, titulo: "Revisión jugando",
    texto: "Contamos dientitos, buscamos cosquillas con el espejito y revisamos cada rincón como si fuera un mapa del tesoro.",
    color: "var(--teal)",
  },
  {
    img: primerosImg, titulo: "Primeros dientitos",
    texto: "Acompañamos la salida de los primeros dientes y resolvemos dudas de cepillado, chupón y biberón sin regaños.",
    color: "var(--coral)",
  },
  {
    img: limpiezaImg, titulo: "Limpieza y flúor",
    texto: "Una limpieza suave que deja los dientes brillantes, con flúor de sabores para que salgan más fuertes.",
    color: "var(--coral)",
  },
  {
    img: cariesImg, titulo: "Adiós caries, sin lágrimas",
    texto: "Si aparece una caries, la tratamos con calma, paso a paso y contando todo antes de hacerlo. Sin sorpresas.",
    color: "var(--teal)",
  },
];

const preguntas = [
  {
    q: "¿A qué edad conviene la primera visita?",
    a: "Desde que sale el primer dientito, o alrededor del primer cumpleaños. Es una visita cortita para conocernos, revisar la boquita y platicar de cepillado en casa.",
  },
  {
    q: "¿Puedo quedarme con mi peque todo el tiempo?",
    a: "Claro que sí. Mamá, papá o quien lo acompañe puede estar presente durante toda la visita, tomándole la mano si eso lo hace sentir más tranquilo.",
  },
  {
    q: "¿Qué pasa si mi peque tiene miedo?",
    a: "Vamos a su ritmo. Primero jugamos, le enseñamos los instrumentos con nombres divertidos y solo avanzamos cuando se siente listo. Nunca forzamos.",
  },
  {
    q: "¿La primera visita tiene costo?",
    a: "La primera visita de revisión no tiene costo. Si se necesita algún tratamiento, te explicamos opciones y precios antes de empezar, sin compromiso.",
  },
];

const menu = [
  { label: "Inicio", href: "#inicio" },
  { label: "Tratamientos", href: "#tratamientos" },
  { label: "El consultorio", href: "#consultorio" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export default function App() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [faqAbierta, setFaqAbierta] = useState<number | null>(0);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [confirmada, setConfirmada] = useState<Cita | null>(null);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [citas, setCitas] = useState<RecordRow[]>([]);
  const [form, setForm] = useState<Cita>({ nombre: "", tratamiento: "Revisión jugando", dia: "Lunes", horario: "10:00" });
  const idemRef = useRef("");

  async function cargarCitas() {
    const data = await api<{ records: RecordRow[] }>("records.list", { collection: "citas" });
    setCitas(data.records ?? []);
  }

  useEffect(() => {
    cargarCitas().catch(() => { /* la agenda se reintenta al agendar */ });
  }, []);

  function abrirAgenda() {
    setConfirmada(null);
    setError("");
    idemRef.current = `cita-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    setModalAbierto(true);
    setMenuAbierto(false);
  }

  async function enviarCita(e: React.FormEvent) {
    e.preventDefault();
    if (!form.nombre.trim()) { setError("Cuéntanos el nombre o apodo de tu peque."); return; }
    setGuardando(true);
    setError("");
    try {
      const value = { ...form, nombre: form.nombre.trim() };
      await api("records.create", { collection: "citas", value, idempotency_key: idemRef.current });
      await cargarCitas().catch(() => undefined);
      setConfirmada(value);
      setForm({ nombre: "", tratamiento: "Revisión jugando", dia: "Lunes", horario: "10:00" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Algo salió mal. Inténtalo de nuevo.");
    } finally {
      setGuardando(false);
    }
  }

  const inputCls = "w-full rounded-2xl border-2 border-[var(--line)] bg-white px-4 py-3 font-bold text-[var(--ink)] outline-none focus:border-[var(--teal)]";

  return (
    <div
      data-safe-area-inset-root="true"
      className="dientitos-page min-h-screen overflow-x-clip bg-[var(--cream)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      {!modalAbierto && <SocialLinks />}
      {/* Barra superior */}
      <div className="bg-[var(--teal)] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2 text-[13px] font-bold sm:justify-between">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Av. de los Juegos 45, Col. Centro</span>
          <span className="inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Lun a Vie · 9:00 a 18:00</span>
            <a href="tel:+521230004455" className="inline-flex items-center gap-1.5 hover:underline"><Phone className="h-3.5 w-3.5" /> 123 000 4455</a>
          </span>
        </div>
      </div>

      {/* Header */}
      <header
        data-safe-area-sticky-top
        className="sticky z-40 border-b border-[var(--line)] bg-white/95 backdrop-blur"
        style={{ top: "var(--safe-area-inset-top)" }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <a href="#inicio" className="flex items-center gap-2.5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--teal)] text-white shadow-[0_6px_16px_rgba(14,149,148,.35)]">
              <Tooth />
            </span>
            <span className="leading-none">
              <span className="font-display block text-[22px] font-bold text-[var(--ink)]">Dientitos <span className="text-[var(--coral)]">Felices</span></span>
              <span className="mt-0.5 block text-[11px] font-black uppercase tracking-[0.14em] text-[var(--teal)]">odontología para niños</span>
            </span>
          </a>
          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Menú principal">
            {menu.map((m) => (
              <a key={m.href} href={m.href} className="rounded-full px-3.5 py-2 font-extrabold text-[var(--ink)] transition hover:bg-[var(--teal-soft)] hover:text-[var(--teal-dark)]">{m.label}</a>
            ))}
          </nav>
          <button
            onClick={abrirAgenda}
            className="ml-auto rounded-full bg-[var(--coral)] px-5 py-2.5 font-black text-white shadow-[0_8px_20px_rgba(255,122,69,.4)] transition hover:-translate-y-0.5 hover:bg-[var(--coral-dark)] lg:ml-2"
          >
            Agendar visita
          </button>
          <button
            onClick={() => setMenuAbierto((v) => !v)}
            aria-expanded={menuAbierto}
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
            className="grid h-11 w-11 place-items-center rounded-full bg-[var(--teal-soft)] text-[var(--teal-dark)] lg:hidden"
          >
            {menuAbierto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {menuAbierto && (
          <nav className="border-t border-[var(--line)] px-4 py-3 lg:hidden" aria-label="Menú móvil">
            <div className="flex flex-wrap gap-2">
              {menu.map((m) => (
                <a key={m.href} href={m.href} onClick={() => setMenuAbierto(false)} className="rounded-full bg-[var(--teal-soft)] px-4 py-2 font-extrabold text-[var(--teal-dark)]">{m.label}</a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="inicio" className="relative overflow-hidden">
          <div className="dots-teal absolute left-2 top-10 h-28 w-36 opacity-40" aria-hidden="true" />
          <div className="dots-coral absolute bottom-8 right-4 h-24 w-40 opacity-40" aria-hidden="true" />
          <div className="absolute -left-16 top-64 h-44 w-44 rounded-full bg-[var(--teal-soft)]" aria-hidden="true" />
          <div className="absolute -right-10 top-16 h-28 w-28 rounded-full border-[14px] border-[var(--cream-2)]" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:pt-14 lg:grid-cols-2 lg:pb-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[12px] font-black uppercase tracking-[0.18em] text-[var(--teal)] shadow-sm">
                <Sparkles className="h-4 w-4 text-[var(--coral)]" /> Odontología infantil
              </p>
              <h1 className="font-display mt-5 text-[clamp(2.5rem,8vw,4.4rem)] font-bold leading-[1.02] text-[var(--ink)]">
                Sonrisas <span className="text-[var(--teal)]">pequeñas</span>,<br />
                cuidados <span className="text-[var(--coral)]">enormes</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg font-semibold leading-relaxed text-[var(--muted)]">
                Ir al dentista también puede ser un juego. Aquí explicamos cada paso con cuentos y
                cosquillas, sin prisas y sin miedo, para que tu peque salga sonriendo y quiera volver.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button onClick={abrirAgenda} className="rounded-full bg-[var(--coral)] px-7 py-3.5 text-lg font-black text-white shadow-[0_10px_24px_rgba(255,122,69,.45)] transition hover:-translate-y-0.5 hover:bg-[var(--coral-dark)]">
                  Reservar primera visita
                </button>
                <a href="#tratamientos" className="rounded-full border-[3px] border-[var(--teal)] bg-white px-7 py-3 text-lg font-black text-[var(--teal-dark)] transition hover:-translate-y-0.5 hover:bg-[var(--teal-soft)]">
                  Conocer tratamientos
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-extrabold text-[var(--ink)]">
                <li className="inline-flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--teal-soft)] text-[var(--teal)]"><Heart className="h-4.5 w-4.5 h-[18px] w-[18px]" /></span> Primera visita sin costo</li>
                <li className="inline-flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#ffe9dd] text-[var(--coral)]"><Sparkles className="h-[18px] w-[18px]" /></span> Atendemos desde 1 año</li>
                <li className="inline-flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--teal-soft)] text-[var(--teal)]"><Users className="h-[18px] w-[18px]" /></span> Papás siempre presentes</li>
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-full bg-[var(--coral)] opacity-25" aria-hidden="true" />
              <div className="relative aspect-square overflow-hidden rounded-full border-[10px] border-[var(--teal)] shadow-[0_24px_50px_rgba(7,107,110,.25)] outline outline-4 outline-offset-8 outline-[var(--coral)]">
                <img src={heroImg} alt="Niña sonriendo durante su visita al consultorio dental" className="h-full w-full object-cover" />
              </div>
              <div className="floaty absolute -left-1 top-10 flex items-center gap-2 rounded-3xl bg-white px-4 py-3 shadow-[0_14px_30px_rgba(23,63,66,.18)] sm:left-2">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#fff1cf] text-[#e9a100]"><Star className="h-5 w-5 fill-current" /></span>
                <span className="leading-tight">
                  <span className="font-display block text-lg font-bold">Sin miedo</span>
                  <span className="block text-xs font-bold text-[var(--muted)]">a su ritmo, jugando</span>
                </span>
              </div>
              <div className="floaty2 absolute -right-1 bottom-10 flex items-center gap-2 rounded-3xl bg-white px-4 py-3 shadow-[0_14px_30px_rgba(23,63,66,.18)] sm:right-2">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--teal-soft)] text-[var(--teal)]"><CalendarCheck className="h-5 w-5" /></span>
                <span className="leading-tight">
                  <span className="font-display block text-lg font-bold">Cita en 2 minutos</span>
                  <span className="block text-xs font-bold text-[var(--muted)]">elige día y horario</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Tratamientos */}
        <section id="tratamientos" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <div className="dots-coral mx-auto h-5 w-28 opacity-60" aria-hidden="true" />
              <h2 className="font-display mt-3 text-[clamp(1.9rem,5vw,2.9rem)] font-bold leading-tight">
                ¿En qué podemos ayudar a tu <span className="text-[var(--coral)]">peque</span>?
              </h2>
              <p className="mt-3 text-lg font-semibold text-[var(--muted)]">
                Tratamientos pensados para niños de verdad: cortitos, claros y con mucha paciencia.
              </p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {tratamientos.map((t) => (
                <article key={t.titulo} className="group overflow-hidden rounded-[2rem] border-2 border-[var(--line)] bg-[var(--cream)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(7,107,110,.16)]">
                  <div className="overflow-hidden">
                    <img src={t.img} alt={t.titulo} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <span className="block h-2 w-12 rounded-full" style={{ background: t.color }} aria-hidden="true" />
                    <h3 className="font-display mt-3 text-[22px] font-bold leading-tight">{t.titulo}</h3>
                    <p className="mt-2 font-semibold leading-relaxed text-[var(--muted)]">{t.texto}</p>
                    <button onClick={() => { setForm((f) => ({ ...f, tratamiento: t.titulo })); abrirAgenda(); }} className="mt-4 font-black text-[var(--teal-dark)] underline decoration-[var(--coral)] decoration-[3px] underline-offset-4 hover:text-[var(--coral-dark)]">
                      Agendar este
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* El consultorio */}
        <section id="consultorio" className="relative overflow-hidden bg-[var(--teal-soft)] py-16 sm:py-20">
          <div className="dots-teal absolute right-4 top-8 h-24 w-36 opacity-30" aria-hidden="true" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/50" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
            <div className="relative">
              <div className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[2.5rem] bg-[var(--coral)] opacity-30" aria-hidden="true" />
              <img src={salaImg} alt="Sala de espera colorida del consultorio, pensada para jugar" className="relative aspect-[4/3] w-full rounded-[2.5rem] border-8 border-white object-cover shadow-[0_24px_50px_rgba(7,107,110,.22)]" />
            </div>
            <div>
              <h2 className="font-display text-[clamp(1.9rem,5vw,2.9rem)] font-bold leading-tight">
                Un lugar pensado para <span className="text-[var(--teal)]">jugar</span> antes de sentarse en el sillón
              </h2>
              <p className="mt-4 text-lg font-semibold leading-relaxed text-[var(--muted)]">
                Nada de salas aburridas ni olores de hospital. Nuestro consultorio se parece más a
                una casita de juegos, para que la visita empiece con risas y no con nervios.
              </p>
              <ul className="mt-7 space-y-4">
                {[
                  { icon: Gamepad2, titulo: "Sala de juegos", texto: "Libros, bloques y dibujos para esperar entretenidos." },
                  { icon: Armchair, titulo: "Sillones de colores", texto: "Sillones bajitos y cómodos, a la medida de los peques." },
                  { icon: Trophy, titulo: "Premios al terminar", texto: "Calcomanía de valiente y diploma de sonrisa brillante." },
                ].map((p) => (
                  <li key={p.titulo} className="flex gap-4 rounded-3xl bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--teal)] text-white"><p.icon className="h-6 w-6" /></span>
                    <span>
                      <span className="font-display block text-xl font-bold">{p.titulo}</span>
                      <span className="block font-semibold text-[var(--muted)]">{p.texto}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Preguntas */}
        <section id="preguntas" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4">
            <div className="text-center">
              <div className="dots-teal mx-auto h-5 w-28 opacity-50" aria-hidden="true" />
              <h2 className="font-display mt-3 text-[clamp(1.9rem,5vw,2.9rem)] font-bold leading-tight">
                Preguntas de <span className="text-[var(--teal)]">mamás y papás</span>
              </h2>
            </div>
            <div className="mt-9 space-y-3">
              {preguntas.map((p, i) => {
                const abierta = faqAbierta === i;
                return (
                  <div key={p.q} className={`overflow-hidden rounded-3xl border-2 transition ${abierta ? "border-[var(--teal)] bg-[var(--teal-soft)]" : "border-[var(--line)] bg-[var(--cream)]"}`}>
                    <button
                      onClick={() => setFaqAbierta(abierta ? null : i)}
                      aria-expanded={abierta}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                    >
                      <span className="font-display text-lg font-bold sm:text-xl">{p.q}</span>
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-white transition ${abierta ? "rotate-180 bg-[var(--coral)]" : "bg-[var(--teal)]"}`}>
                        <ChevronDown className="h-5 w-5" />
                      </span>
                    </button>
                    {abierta && <p className="px-5 pb-5 font-semibold leading-relaxed text-[var(--muted)]">{p.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA / Contacto */}
        <section id="contacto" className="px-4 pb-16 sm:pb-20">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[var(--coral)] to-[#ff9a5c] px-6 py-12 text-center text-white shadow-[0_24px_50px_rgba(255,122,69,.35)] sm:px-10">
            <div className="dots-white absolute left-6 top-6 h-20 w-32 opacity-70" aria-hidden="true" />
            <div className="dots-white absolute bottom-6 right-6 h-20 w-32 opacity-70" aria-hidden="true" />
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--teal)] opacity-30" aria-hidden="true" />
            <div className="relative">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-[var(--teal)]"><Tooth className="h-9 w-9" /></span>
              <h2 className="font-display mt-4 text-[clamp(2rem,6vw,3.2rem)] font-bold leading-tight">¿Listos para la primera visita?</h2>
              <p className="mx-auto mt-3 max-w-xl text-lg font-bold text-white/90">
                Reserva en dos minutos y ven a conocer el consultorio jugando. La primera revisión no tiene costo.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button onClick={abrirAgenda} className="rounded-full bg-white px-8 py-3.5 text-lg font-black text-[var(--coral-dark)] shadow-lg transition hover:-translate-y-0.5 hover:bg-[var(--cream)]">
                  Agendar ahora
                </button>
                <a href="tel:+521230004455" className="inline-flex items-center gap-2 rounded-full border-[3px] border-white px-7 py-3 text-lg font-black text-white transition hover:-translate-y-0.5 hover:bg-white/15">
                  <Phone className="h-5 w-5" /> 123 000 4455
                </a>
              </div>
              {citas.length > 0 && (
                <p className="mt-5 font-bold text-white/85">
                  Ya van {citas.length} {citas.length === 1 ? "visita agendada" : "visitas agendadas"} desde esta página.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--teal-deep)] text-white">
        <div className="mx-auto grid max-w-6xl gap-9 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-[var(--teal)]"><Tooth className="h-6 w-6" /></span>
              <span className="font-display text-xl font-bold">Dientitos Felices</span>
            </div>
            <p className="mt-3 font-semibold text-white/75">Odontología para niños. Ir al dentista también puede ser un juego.</p>
          </div>
          <nav aria-label="Menú del pie de página">
            <h3 className="font-display text-lg font-bold">Explora</h3>
            <ul className="mt-3 space-y-2 font-bold text-white/80">
              {menu.map((m) => (
                <li key={m.href}><a href={m.href} className="hover:text-white hover:underline">{m.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="font-display text-lg font-bold">Horario</h3>
            <p className="mt-3 font-bold text-white/80">Lunes a viernes<br />9:00 a 18:00</p>
            <p className="mt-2 font-semibold text-white/65">Sábados con cita previa.</p>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold">Visítanos</h3>
            <p className="mt-3 inline-flex items-start gap-2 font-bold text-white/80"><MapPin className="mt-0.5 h-5 w-5 shrink-0" /> Av. de los Juegos 45, Col. Centro</p>
            <p className="mt-2">
              <a href="tel:+521230004455" className="inline-flex items-center gap-2 font-bold text-white/80 hover:text-white hover:underline"><Phone className="h-5 w-5" /> 123 000 4455</a>
            </p>
          </div>
        </div>
        <div className="border-t border-white/15 py-4 text-center text-sm font-bold text-white/60">
          Dientitos Felices · Sitio demo en español
        </div>
      </footer>

      {/* Modal de agenda */}
      {modalAbierto && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[rgba(5,79,82,.55)] px-4 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
          <div className="flex min-h-full items-center justify-center">
            <div role="dialog" aria-modal="true" aria-label="Agendar visita" className="relative w-full max-w-md rounded-[2rem] bg-white p-6 shadow-2xl sm:p-8">
              <div className="dots-coral absolute right-14 top-5 h-8 w-20 opacity-50" aria-hidden="true" />
              <button onClick={() => setModalAbierto(false)} aria-label="Cerrar" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[var(--teal-soft)] text-[var(--teal-dark)] hover:bg-[var(--line)]">
                <X className="h-5 w-5" />
              </button>
              {confirmada ? (
                <div className="py-4 text-center">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[var(--teal-soft)] text-[var(--teal)]">
                    <CheckCircle2 className="h-11 w-11" />
                  </span>
                  <h2 className="font-display mt-4 text-3xl font-bold">¡Visita agendada!</h2>
                  <p className="mt-3 font-semibold leading-relaxed text-[var(--muted)]">
                    <span className="[overflow-wrap:anywhere] font-black text-[var(--ink)]">{confirmada.nombre}</span> tiene su visita de{" "}
                    <strong className="text-[var(--ink)]">{confirmada.tratamiento}</strong> el{" "}
                    <strong className="text-[var(--ink)]">{confirmada.dia.toLowerCase()}</strong> a las{" "}
                    <strong className="text-[var(--ink)]">{confirmada.horario}</strong>. ¡Los esperamos jugando!
                  </p>
                  <button onClick={() => setModalAbierto(false)} className="mt-6 w-full rounded-full bg-[var(--coral)] px-6 py-3.5 text-lg font-black text-white transition hover:bg-[var(--coral-dark)]">
                    ¡Perfecto!
                  </button>
                </div>
              ) : (
                <>
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-[var(--teal)] text-white"><Tooth className="h-8 w-8" /></span>
                  <h2 className="font-display mt-3 text-3xl font-bold">Agendar visita</h2>
                  <p className="mt-1 font-semibold text-[var(--muted)]">Elige tratamiento, día y horario. Tarda dos minutos.</p>
                  <form onSubmit={enviarCita} className="mt-5 space-y-4">
                    <label className="block">
                      <span className="mb-1.5 block font-black">Nombre o apodo de tu peque</span>
                      <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Ej. Sofi" className={inputCls} maxLength={60} />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block font-black">Tratamiento</span>
                      <select value={form.tratamiento} onChange={(e) => setForm({ ...form, tratamiento: e.target.value })} className={inputCls}>
                        {tratamientos.map((t) => <option key={t.titulo} value={t.titulo}>{t.titulo}</option>)}
                      </select>
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="block">
                        <span className="mb-1.5 block font-black">Día</span>
                        <select value={form.dia} onChange={(e) => setForm({ ...form, dia: e.target.value })} className={inputCls}>
                          {["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"].map((d) => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block font-black">Horario</span>
                        <select value={form.horario} onChange={(e) => setForm({ ...form, horario: e.target.value })} className={inputCls}>
                          {["9:00", "10:00", "11:00", "12:00", "16:00", "17:00"].map((h) => <option key={h} value={h}>{h}</option>)}
                        </select>
                      </label>
                    </div>
                    {error && <p role="alert" className="rounded-2xl bg-[#ffe9dd] px-4 py-3 font-bold text-[var(--coral-dark)]">{error}</p>}
                    <button type="submit" disabled={guardando} className="w-full rounded-full bg-[var(--coral)] px-6 py-3.5 text-lg font-black text-white shadow-[0_10px_24px_rgba(255,122,69,.4)] transition hover:bg-[var(--coral-dark)] disabled:opacity-60">
                      {guardando ? "Agendando…" : "Confirmar visita"}
                    </button>
                    <button type="button" onClick={() => setModalAbierto(false)} className="w-full rounded-full px-6 py-2 font-black text-[var(--muted)] hover:text-[var(--ink)]">
                      Cancelar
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
