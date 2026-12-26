import { useEffect, useState } from "react";
import { Anchor, ArrowDown, ArrowRight, CalendarDays, Check, Clock, Flame, Fish, Grape, MapPin, Phone, Sun, Users } from "lucide-react";
import heroImg from "./assets/f10e0ebb05007a02-image_c0036f647ec4.webp";
import interiorImg from "./assets/494e02bee015283e-image_b20a67a13c7f.webp";
import arrozImg from "./assets/468ba63a25fce68d-image_3d5ac704535c.webp";
import pescaImg from "./assets/fde48a8b0b010953-image_b012b0bf734a.webp";
import aperitivoImg from "./assets/47af0ff100cd364e-image_e31e28cbd4f8.webp";
import cremaImg from "./assets/d392ebb7f1ff6fc6-image_48f58da96171.webp";

type Reserva = { fecha: string; hora: string; personas: string };
type RecordItem = { id: string; value: Reserva; created_at?: string };

async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(json.error || "No se pudo completar la solicitud.");
  return json.data;
}

const dishes = [
  {
    id: "arroz",
    name: "Arroz caldoso de la bahía",
    price: "$420",
    img: arrozImg,
    alt: "Arroz caldoso de la bahía servido en cazuela",
    desc: "Caldo de pescado de roca, mejillones que se abren al vapor y un toque de azafrán. Se sirve humeante, para comer a cucharadas sin prisa.",
    tag: "A la leña",
  },
  {
    id: "pesca",
    name: "Pesca del día a la brasa",
    price: "$380",
    img: pescaImg,
    alt: "Pesca del día a la brasa con verduras",
    desc: "Lo que traiga la barca al amanecer, marcado sobre carbón y terminado con aceite de hierbas del huerto y limón asado.",
    tag: "Del muelle",
  },
  {
    id: "aperitivo",
    name: "Aperitivo del muelle",
    price: "$210",
    img: aperitivoImg,
    alt: "Aperitivo del muelle para compartir",
    desc: "Bocados fríos y templados para abrir la mesa: encurtidos de la casa, pan tostado y lo mejor de la lonja en pequeño formato.",
    tag: "Para empezar",
  },
  {
    id: "crema",
    name: "Crema tostada con frutos rojos",
    price: "$150",
    img: cremaImg,
    alt: "Crema tostada con frutos rojos",
    desc: "Superficie crujiente de caramelo, centro suave de vainilla y frutos rojos apenas macerados. El final dulce de la sobremesa.",
    tag: "Dulce",
  },
];

const strip = [
  { icon: Fish, label: "Pescado del día", note: "De la barca a la mesa" },
  { icon: Flame, label: "Arroces a leña", note: "Fuego lento, caldo largo" },
  { icon: Sun, label: "Terraza todo el año", note: "Frente al faro" },
  { icon: Grape, label: "Bodega del puerto", note: "Blancos con salitre" },
];

function fmtFecha(f: string) {
  if (!f) return "";
  const d = new Date(`${f}T12:00:00`);
  if (isNaN(d.getTime())) return f;
  return d.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" });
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

export default function App() {
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("20:00");
  const [personas, setPersonas] = useState("2");
  const [reservas, setReservas] = useState<RecordItem[]>([]);
  const [estado, setEstado] = useState<"idle" | "saving" | "ok" | "error">("idle");
  const [mensaje, setMensaje] = useState("");
  const [confirmada, setConfirmada] = useState<Reserva | null>(null);

  const cargar = async () => {
    const data = await api("records.list", { collection: "reservas" });
    const recs: RecordItem[] = data?.records ?? [];
    setReservas(recs);
    return recs;
  };

  useEffect(() => {
    cargar().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reservar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fecha) {
      setEstado("error");
      setMensaje("Elige una fecha para apartar tu mesa.");
      return;
    }
    setEstado("saving");
    setMensaje("");
    const value: Reserva = { fecha, hora, personas };
    try {
      const created = await api("records.create", {
        collection: "reservas",
        value,
        idempotency_key: `reserva-${fecha}-${hora}-${personas}-${Date.now()}`,
      });
      setConfirmada(value);
      setEstado("ok");
      setMensaje("Tu mesa quedó apartada. Te esperamos junto al agua.");
      if (created?.id) {
        setReservas((prev) => [created as RecordItem, ...prev.filter((r) => r.id !== created.id)]);
      } else {
        await cargar().catch(() => {});
      }
    } catch {
      setEstado("error");
      setMensaje("No pudimos guardar la reserva en este momento. Inténtalo de nuevo o llámanos al 123 000 1122.");
    }
  };

  const ultimas = reservas.slice(0, 3);

  return (
    <div
      data-safe-area-inset-root
      className="brisamar-page min-h-screen overflow-x-clip bg-[var(--navy)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      <SocialLinks />
      {/* Header */}
      <header
        data-safe-area-sticky-top
        className="sticky z-50 border-b border-[var(--line)] bg-[var(--navy)]/95 backdrop-blur"
        style={{ top: "var(--safe-area-inset-top)" }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-3 sm:px-8 sm:py-4">
          <nav className="hidden items-center gap-7 text-[.72rem] font-medium uppercase tracking-[.22em] text-[#d8e2ea] md:flex" aria-label="Principal">
            <a className="navlink hover:text-[var(--gold-2)]" href="#carta">Carta</a>
            <a className="navlink hover:text-[var(--gold-2)]" href="#casa">La casa</a>
            <a className="navlink hover:text-[var(--gold-2)]" href="#reservas">Reservas</a>
          </nav>
          <span className="flex items-center gap-2 text-[var(--gold)] md:hidden">
            <Anchor size={18} aria-hidden />
          </span>

          <a href="#inicio" className="justify-self-center text-center">
            <span className="font-serif-d block text-[clamp(1.35rem,5vw,2rem)] font-semibold leading-none tracking-[.28em] text-white">
              BRISAMAR
            </span>
            <span className="gold-rule mx-auto mt-2 block w-24" />
            <span className="mt-2 block text-[.58rem] font-medium uppercase tracking-[.5em] text-[var(--gold-2)]">
              Cocina del puerto
            </span>
          </a>

          <div className="flex items-center justify-end gap-3 sm:gap-5">
            <span className="text-[.72rem] font-medium tracking-[.22em] text-[#d8e2ea]" aria-label="Idioma: español">ES</span>
            <a
              href="#reservas"
              className="hidden border border-[var(--gold)] px-4 py-2 text-[.7rem] font-semibold uppercase tracking-[.2em] text-[var(--gold-2)] transition hover:bg-[var(--gold)] hover:text-[var(--navy)] sm:block"
            >
              Reservar mesa
            </a>
            <a
              href="#reservas"
              className="border border-[var(--gold)] px-3 py-2 text-[.65rem] font-semibold uppercase tracking-[.16em] text-[var(--gold-2)] sm:hidden"
            >
              Reservar
            </a>
          </div>
        </div>
        <nav className="flex items-center justify-center gap-8 pb-3 text-[.68rem] font-medium uppercase tracking-[.24em] text-[#d8e2ea] md:hidden" aria-label="Secciones">
          <a href="#carta">Carta</a>
          <a href="#casa">La casa</a>
          <a href="#reservas">Reservas</a>
        </nav>
      </header>

      {/* Hero */}
      <section id="inicio" className="relative flex min-h-[calc(100svh-92px)] items-end overflow-hidden">
        <img
          src={heroImg}
          alt="Terraza de Brisamar frente al mar al atardecer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04101e] via-[#04101e]/35 to-[#04101e]/10" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-40 sm:px-8 sm:pb-20">
          <p className="eyebrow rise text-[var(--gold-2)]">Desde 1998 · Frente al faro</p>
          <h1 className="font-serif-d rise-2 mt-5 max-w-3xl text-[clamp(2.6rem,8vw,5.4rem)] font-medium leading-[1.02] text-white">
            Cenar mirando cómo se enciende el puerto
          </h1>
          <p className="rise-3 mt-6 max-w-xl text-base font-light leading-relaxed text-[#e8eef3] sm:text-lg">
            El sabor llega con la marea: pescado que entra por la mañana, arroces que
            respiran a leña y sobremesas largas mientras el cielo cambia de color.
          </p>
          <div className="rise-3 mt-9 flex flex-wrap gap-3">
            <a
              href="#carta"
              className="inline-flex items-center gap-2 bg-[var(--gold)] px-7 py-3.5 text-[.72rem] font-semibold uppercase tracking-[.22em] text-[var(--navy)] transition hover:bg-[var(--gold-2)]"
            >
              Ver la carta <ArrowRight size={15} aria-hidden />
            </a>
            <a
              href="#reservas"
              className="inline-flex items-center gap-2 border border-white/80 px-7 py-3.5 text-[.72rem] font-semibold uppercase tracking-[.22em] text-white transition hover:bg-white hover:text-[var(--navy)]"
            >
              Reservar
            </a>
          </div>
          <a href="#casa" aria-label="Bajar a la sección La casa" className="mt-12 hidden text-white/70 transition hover:text-[var(--gold-2)] sm:inline-block">
            <ArrowDown size={20} aria-hidden />
          </a>
        </div>
      </section>

      {/* Franja de datos */}
      <section aria-label="Lo que nos define" className="border-y border-[var(--line)] bg-[var(--navy)]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
          {strip.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col items-center gap-2 px-4 py-8 text-center ${i > 0 ? "border-l border-white/10" : ""} ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "border-l-0 lg:border-l" : ""}`}
            >
              <s.icon size={22} className="text-[var(--gold)]" aria-hidden />
              <p className="font-serif-d text-xl leading-tight text-white">{s.label}</p>
              <p className="text-[.68rem] uppercase tracking-[.2em] text-[#9fb2c1]">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* La casa */}
      <section id="casa" className="bg-[var(--cream)]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-[#9a7a3d]">La casa</p>
            <h2 className="font-serif-d mt-4 text-[clamp(2.1rem,5.5vw,3.6rem)] font-medium leading-[1.08] text-[var(--navy)]">
              Una mesa puesta entre el azul y la luz
            </h2>
            <span className="mt-6 block h-px w-20 bg-[var(--gold)]" />
            <p className="mt-6 max-w-lg text-base font-light leading-relaxed text-[#42505c] sm:text-lg">
              Brisamar nació como una cocina pequeña junto a las barcas, con cuatro mesas
              y una olla que nunca se apagaba. Hoy seguimos cocinando igual: temprano,
              con lo que el mar decida traer y sin esconder el sabor detrás de nada.
            </p>
            <p className="mt-4 max-w-lg text-base font-light leading-relaxed text-[#42505c] sm:text-lg">
              Dentro, madera clara y lino; fuera, la terraza mirando al faro. En ambos
              lados manda lo mismo: que nadie tenga prisa por levantarse.
            </p>
            <dl className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-[#ddd0b8] pt-7">
              <div>
                <dt className="font-serif-d text-3xl text-[var(--navy)]">1998</dt>
                <dd className="mt-1 text-[.65rem] uppercase tracking-[.18em] text-[var(--muted)]">Desde</dd>
              </div>
              <div>
                <dt className="font-serif-d text-3xl text-[var(--navy)]">13–23 h</dt>
                <dd className="mt-1 text-[.65rem] uppercase tracking-[.18em] text-[var(--muted)]">Cocina abierta</dd>
              </div>
              <div>
                <dt className="font-serif-d text-3xl text-[var(--navy)]">1 faro</dt>
                <dd className="mt-1 text-[.65rem] uppercase tracking-[.18em] text-[var(--muted)]">De vecino</dd>
              </div>
            </dl>
          </div>
          <figure className="relative">
            <div className="absolute -left-3 -top-3 hidden h-full w-full border border-[var(--gold)] sm:block" aria-hidden />
            <img
              src={interiorImg}
              alt="Interior de Brisamar con mesas junto a los ventanales"
              className="relative aspect-[4/5] w-full object-cover sm:aspect-[5/6]"
              loading="lazy"
            />
            <figcaption className="font-serif-d mt-4 text-lg italic text-[#7a6a4d]">
              El comedor, a la hora en que entra la última luz.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Carta */}
      <section id="carta" className="bg-[var(--cream)] pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#ddd0b8] pt-14">
            <div>
              <p className="eyebrow text-[#9a7a3d]">De la carta</p>
              <h2 className="font-serif-d mt-3 text-[clamp(2.1rem,5.5vw,3.4rem)] font-medium leading-none text-[var(--navy)]">
                Lo que sale hoy de la cocina
              </h2>
            </div>
            <p className="max-w-xs text-sm font-light leading-relaxed text-[var(--muted)]">
              Cuatro platos que resumen la casa. La carta completa cambia con la lonja.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {dishes.map((d) => (
              <article key={d.id} className="dish flex flex-col bg-white shadow-[0_18px_40px_-24px_rgba(6,22,37,.35)]">
                <div className="relative overflow-hidden">
                  <img src={d.img} alt={d.alt} className="dish-img aspect-[4/3] w-full object-cover" loading="lazy" />
                  <span className="absolute left-3 top-3 bg-[var(--navy)]/85 px-3 py-1 text-[.62rem] font-medium uppercase tracking-[.2em] text-[var(--gold-2)]">
                    {d.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif-d text-[1.45rem] font-semibold leading-tight text-[var(--navy)]">{d.name}</h3>
                    <span className="font-serif-d shrink-0 text-[1.35rem] font-semibold text-[#9a7a3d]">{d.price}</span>
                  </div>
                  <span className="mt-3 block h-px w-10 bg-[var(--gold)]" />
                  <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-[#52616d]">{d.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Reservas */}
      <section id="reservas" className="relative overflow-hidden bg-[var(--navy-2)]">
        <div className="pointer-events-none absolute inset-0 opacity-[.55]" aria-hidden>
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[var(--line)]" />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[var(--line)]" />
          <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full border border-[var(--line)]" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow text-[var(--gold-2)]">Reservas</p>
            <h2 className="font-serif-d mt-4 text-[clamp(2.2rem,6vw,3.8rem)] font-medium leading-[1.05] text-white">
              Aparta tu mesa junto al agua
            </h2>
            <p className="mt-5 max-w-md text-base font-light leading-relaxed text-[#c3d2de]">
              Elige día y hora y guarda tu sitio en la terraza. Si el viento cambia los
              planes, te acomodamos dentro, junto al ventanal.
            </p>
            <ul className="mt-8 space-y-3 text-sm font-light text-[#c3d2de]">
              <li className="flex items-center gap-3"><MapPin size={16} className="shrink-0 text-[var(--gold)]" aria-hidden /> Paseo del Faro 12, Puerto Azul</li>
              <li className="flex items-center gap-3"><Clock size={16} className="shrink-0 text-[var(--gold)]" aria-hidden /> Mar a Dom · 13:00 a 23:00</li>
              <li className="flex items-center gap-3"><Phone size={16} className="shrink-0 text-[var(--gold)]" aria-hidden /> 123 000 1122</li>
            </ul>

            {ultimas.length > 0 && (
              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="text-[.65rem] font-medium uppercase tracking-[.24em] text-[#9fb2c1]">Mesas apartadas hace poco</p>
                <ul className="mt-3 space-y-2">
                  {ultimas.map((r) => (
                    <li key={r.id} className="flex items-center gap-2 text-sm font-light capitalize text-[#d8e2ea]">
                      <Check size={14} className="shrink-0 text-[var(--gold)]" aria-hidden />
                      <span className="[overflow-wrap:anywhere]">
                        {fmtFecha(r.value?.fecha)} · {r.value?.hora} h · {r.value?.personas}{" "}
                        {r.value?.personas === "1" ? "persona" : "personas"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <form onSubmit={reservar} className="border border-[var(--line)] bg-[var(--navy)]/70 p-6 sm:p-9">
            <div className="grid gap-6 sm:grid-cols-3">
              <label className="block">
                <span className="flex items-center gap-2 text-[.68rem] font-medium uppercase tracking-[.22em] text-[var(--gold-2)]">
                  <CalendarDays size={14} aria-hidden /> Fecha
                </span>
                <input
                  type="date"
                  value={fecha}
                  onChange={(e) => { setFecha(e.target.value); setEstado("idle"); }}
                  className="mt-3 w-full border border-white/25 bg-transparent px-3 py-3 text-base font-light text-white outline-none transition focus:border-[var(--gold)]"
                />
              </label>
              <label className="block">
                <span className="flex items-center gap-2 text-[.68rem] font-medium uppercase tracking-[.22em] text-[var(--gold-2)]">
                  <Clock size={14} aria-hidden /> Hora
                </span>
                <select
                  value={hora}
                  onChange={(e) => { setHora(e.target.value); setEstado("idle"); }}
                  className="mt-3 w-full border border-white/25 bg-[var(--navy)] px-3 py-3 text-base font-light text-white outline-none transition focus:border-[var(--gold)]"
                >
                  {["13:00", "14:00", "15:00", "16:00", "18:00", "19:00", "20:00", "21:00", "22:00"].map((h) => (
                    <option key={h} value={h}>{h}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="flex items-center gap-2 text-[.68rem] font-medium uppercase tracking-[.22em] text-[var(--gold-2)]">
                  <Users size={14} aria-hidden /> Personas
                </span>
                <select
                  value={personas}
                  onChange={(e) => { setPersonas(e.target.value); setEstado("idle"); }}
                  className="mt-3 w-full border border-white/25 bg-[var(--navy)] px-3 py-3 text-base font-light text-white outline-none transition focus:border-[var(--gold)]"
                >
                  {["1", "2", "3", "4", "5", "6", "7", "8"].map((n) => (
                    <option key={n} value={n}>{n} {n === "1" ? "persona" : "personas"}</option>
                  ))}
                </select>
              </label>
            </div>

            <button
              type="submit"
              disabled={estado === "saving"}
              className="mt-8 w-full bg-[var(--gold)] px-7 py-4 text-[.75rem] font-semibold uppercase tracking-[.24em] text-[var(--navy)] transition hover:bg-[var(--gold-2)] disabled:cursor-wait disabled:opacity-60"
            >
              {estado === "saving" ? "Guardando tu mesa…" : "Confirmar reserva"}
            </button>

            {estado === "ok" && confirmada && (
              <div role="status" className="mt-6 border border-[var(--gold)]/60 bg-[var(--gold)]/10 px-5 py-4">
                <p className="flex items-start gap-3 text-sm font-light leading-relaxed text-[#f3e7cb]">
                  <Check size={18} className="mt-0.5 shrink-0 text-[var(--gold-2)]" aria-hidden />
                  <span>
                    {mensaje}{" "}
                    <span className="capitalize">{fmtFecha(confirmada.fecha)}</span> a las {confirmada.hora} h,{" "}
                    {confirmada.personas} {confirmada.personas === "1" ? "persona" : "personas"}.
                  </span>
                </p>
              </div>
            )}
            {estado === "error" && (
              <p role="alert" className="mt-6 border border-red-300/40 bg-red-400/10 px-5 py-4 text-sm font-light leading-relaxed text-red-100">
                {mensaje}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--line)] bg-[var(--navy)]">
        <div className="mx-auto max-w-7xl px-5 py-14 text-center sm:px-8">
          <p className="font-serif-d text-3xl font-semibold tracking-[.28em] text-white">BRISAMAR</p>
          <span className="gold-rule mx-auto mt-4 block w-28" />
          <p className="mt-4 text-[.62rem] font-medium uppercase tracking-[.5em] text-[var(--gold-2)]">Cocina del puerto</p>
          <p className="font-serif-d mt-6 text-xl italic text-[#c3d2de]">El sabor llega con la marea</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-2 text-sm font-light text-[#9fb2c1] sm:flex-row sm:gap-8">
            <span className="flex items-center gap-2"><MapPin size={14} className="text-[var(--gold)]" aria-hidden /> Paseo del Faro 12, Puerto Azul</span>
            <span className="flex items-center gap-2"><Clock size={14} className="text-[var(--gold)]" aria-hidden /> Mar a Dom · 13:00 a 23:00</span>
            <a href="tel:1230001122" className="flex items-center gap-2 transition hover:text-[var(--gold-2)]">
              <Phone size={14} className="text-[var(--gold)]" aria-hidden /> 123 000 1122
            </a>
          </div>
          <nav className="mt-9 flex items-center justify-center gap-8 text-[.68rem] font-medium uppercase tracking-[.24em] text-[#d8e2ea]" aria-label="Pie de página">
            <a className="hover:text-[var(--gold-2)]" href="#carta">Carta</a>
            <a className="hover:text-[var(--gold-2)]" href="#casa">La casa</a>
            <a className="hover:text-[var(--gold-2)]" href="#reservas">Reservas</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
