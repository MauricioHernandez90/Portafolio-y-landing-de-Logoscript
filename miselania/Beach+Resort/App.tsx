import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarDays, Check, Minus, Plus, Users, X } from 'lucide-react';
import heroImg from './assets/e3f478c13869464d-image_aeb720af1710.webp';
import yogaImg from './assets/f5b05e1586bc568a-image_601bf7daa50a.webp';
import snorkelImg from './assets/276b8c221c73c2b4-image_6a28b3eb62e8.webp';
import coralImg from './assets/e8c3ab925592fcb8-image_b84e43d1b3b5.webp';
import beachImg from './assets/a0436a6c212a91bb-image_4e8c7ba59be7.webp';
import SocialLinks from './SocialLinks';

const extras = [
  { id: 'yoga', title: 'Yoga al amanecer', img: yogaImg, alt: 'Sesión de yoga entre palmeras al amanecer en el resort', text: 'Respira entre palmeras y saluda al día antes de que el sol caliente la arena.' },
  { id: 'snorkelling', title: 'Snorkel en aguas claras', img: snorkelImg, alt: 'Persona haciendo snorkel en agua turquesa cristalina', text: 'Nada despacio entre peces de colores, sin reloj y sin prisa.' },
  { id: 'coral', title: 'Paseo por el arrecife', img: coralImg, alt: 'Arrecife de coral rosa y verde bajo el agua', text: 'Corales rosas y verdes te reciben como un jardín que respira bajo el agua.' },
  { id: 'beach', title: 'Playa privada', img: beachImg, alt: 'Playa privada de arena blanca con camastros frente al mar', text: 'Tu camastro te espera reservado, justo donde el atardecer toca el agua.' },
];

function fmt(d: string) {
  const date = new Date(d + 'T12:00:00');
  return Number.isNaN(date.getTime()) ? d : date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [checkIn, setCheckIn] = useState('2026-12-25');
  const [checkOut, setCheckOut] = useState('2026-12-30');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nights = useMemo(() => {
    const ms = new Date(checkOut + 'T12:00:00').getTime() - new Date(checkIn + 'T12:00:00').getTime();
    return Math.round(ms / 86400000);
  }, [checkIn, checkOut]);

  const go = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const check = () => {
    if (!checkIn || !checkOut || nights <= 0) {
      setResult(null);
      setError('Elige una fecha de salida posterior a la de entrada.');
      return;
    }
    setError(null);
    setResult(
      `Buenas noticias: hay habitaciones libres del ${fmt(checkIn)} al ${fmt(checkOut)} · ${nights} ${nights === 1 ? 'noche' : 'noches'} · ${adults} ${adults === 1 ? 'adulto' : 'adultos'}${children ? `, ${children} ${children === 1 ? 'niño' : 'niños'}` : ''}.`
    );
  };

  const stepper = (label: string, value: number, set: (n: number) => void, min: number) => (
    <div className="flex items-center justify-between py-1">
      <span className="text-sm text-[var(--brown)]">{label}</span>
      <span className="flex items-center gap-3">
        <button type="button" aria-label={`Quitar un ${label.toLowerCase()}`} disabled={value <= min}
          onClick={() => { set(Math.max(min, value - 1)); setResult(null); }}
          className="grid h-7 w-7 place-items-center rounded-full border border-[var(--line)] text-[var(--brown)] transition hover:bg-[var(--cream)] disabled:opacity-30">
          <Minus size={13} />
        </button>
        <span className="w-4 text-center text-sm tabular-nums">{value}</span>
        <button type="button" aria-label={`Añadir un ${label.toLowerCase()}`} disabled={value >= 8}
          onClick={() => { set(Math.min(8, value + 1)); setResult(null); }}
          className="grid h-7 w-7 place-items-center rounded-full border border-[var(--line)] text-[var(--brown)] transition hover:bg-[var(--cream)] disabled:opacity-30">
          <Plus size={13} />
        </button>
      </span>
    </div>
  );

  return (
    <div data-safe-area-inset-root className="min-h-screen overflow-x-clip bg-[var(--cream)]"
      style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }}>

      {/* Top bar */}
      <header data-safe-area-sticky-top
        className={`fixed inset-x-0 z-40 transition-colors duration-500 ${scrolled ? 'bg-[var(--cream)]/95 text-[var(--ink)] shadow-[0_1px_0_var(--line)] backdrop-blur' : 'bg-transparent text-white'}`}
        style={{ top: 'var(--safe-area-inset-top)' }}>
        <div className="mx-auto grid max-w-[1440px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-4 py-4 sm:gap-3 sm:px-10">
          <button type="button" onClick={() => setMenuOpen(true)}
            className="group flex items-center gap-3 justify-self-start text-[13px] uppercase tracking-[0.22em]">
            <span className="flex flex-col gap-[5px]" aria-hidden>
              <span className={`block h-px w-6 transition-all group-hover:w-4 ${scrolled ? 'bg-[var(--ink)]' : 'bg-white'}`} />
              <span className={`block h-px w-6 ${scrolled ? 'bg-[var(--ink)]' : 'bg-white'}`} />
              <span className={`block h-px w-6 transition-all group-hover:w-4 ${scrolled ? 'bg-[var(--ink)]' : 'bg-white'}`} />
            </span>
            Menú
          </button>
          <button type="button" onClick={() => go('top')} aria-label="Casa Brisa Azul — volver arriba"
            className="font-serif-d justify-self-center whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] sm:text-lg sm:tracking-[0.42em]">
            Casa&nbsp;Brisa&nbsp;Azul
          </button>
          <button type="button" onClick={() => go('booking')}
            className={`justify-self-end border-b pb-0.5 text-[13px] uppercase tracking-[0.22em] transition hover:opacity-60 ${scrolled ? 'border-[var(--ink)]' : 'border-white'}`}>
            Reservar
          </button>
        </div>
      </header>

      {/* Menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#221812]/[0.97] text-[#f3eadd] pt-[max(1rem,var(--safe-area-inset-top))] pb-10">
          <div className="mx-auto flex min-h-full w-full max-w-[1100px] flex-col px-6 sm:px-10">
            <div className="flex items-center justify-between py-3">
              <span className="font-serif-d text-sm uppercase tracking-[0.42em]">Casa Brisa Azul</span>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/30 transition hover:bg-white hover:text-[#221812]">
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 py-10">
              {[
                { label: 'Bienvenida', target: 'top' },
                { label: 'Experiencias', target: 'extras' },
                { label: 'Consulta disponibilidad', target: 'booking' },
              ].map((item, i) => (
                <button key={item.target} type="button" onClick={() => go(item.target)}
                  className="group flex items-baseline gap-5 border-b border-white/12 py-5 text-left">
                  <span className="text-xs tracking-[0.3em] text-[#c9b896]">0{i + 1}</span>
                  <span className="font-serif-d text-[clamp(2rem,7vw,3.6rem)] font-medium leading-none transition group-hover:translate-x-2 group-hover:italic">
                    {item.label}
                  </span>
                  <ArrowUpRight className="ml-auto shrink-0 opacity-0 transition group-hover:opacity-100" size={26} />
                </button>
              ))}
            </nav>
            <p className="text-sm font-light tracking-wide text-white/60">Agua turquesa · Arena blanca · Calma absoluta</p>
          </div>
        </div>
      )}

      {/* Hero */}
      <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#123b3a] text-white">
        <img src={heroImg} alt="Casa Brisa Azul: agua turquesa, arena blanca y palmeras frente al mar"
          className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/55 via-black/5 to-black/25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/30 via-transparent to-transparent" />

        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end gap-10 px-5 pb-12 pt-28 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
          <div className="max-w-[640px]">
            <h1 className="font-serif-d font-medium leading-[0.95]">
              <span className="block text-[clamp(2.6rem,8vw,5.2rem)]">Donde el mar</span>
              <span className="font-script block pr-4 text-[clamp(3.6rem,11vw,7.5rem)] leading-[1.05]">te abraza despacio</span>
            </h1>
            <p className="mt-5 max-w-[460px] text-base font-light leading-relaxed text-white/90 sm:text-lg">
              Despierta frente a un agua turquesa que apenas se mueve, con los pies en arena blanca y el día entero por delante, sin planes.
            </p>
            <button type="button" onClick={() => go('extras')}
              className="group mt-8 inline-flex items-center gap-3 border-b border-white/70 pb-2 text-[13px] uppercase tracking-[0.26em] transition hover:border-white">
              Descubrir el hotel
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
            </button>
            <SocialLinks />
          </div>

          {/* Booking card */}
          <div id="booking" className="w-full max-w-[360px] shrink-0 bg-white p-6 text-[var(--ink)] shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-7">
            <h2 className="font-serif-d text-[26px] font-medium leading-tight">Consulta disponibilidad</h2>

            <div className="mt-5 border-t border-[var(--line)] pt-4">
              <label className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
                <CalendarDays size={14} /> Fechas
              </label>
              <p className="font-serif-d mt-1 text-xl">{fmt(checkIn)} — {fmt(checkOut)}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">Entrada</span>
                  <input type="date" value={checkIn} aria-label="Fecha de entrada"
                    onChange={(e) => { setCheckIn(e.target.value); setResult(null); }}
                    className="mt-1 w-full border border-[var(--line)] bg-[var(--cream)] px-2 py-2 text-sm outline-none focus:border-[var(--turquoise)]" />
                </label>
                <label className="block">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">Salida</span>
                  <input type="date" value={checkOut} aria-label="Fecha de salida"
                    onChange={(e) => { setCheckOut(e.target.value); setResult(null); }}
                    className="mt-1 w-full border border-[var(--line)] bg-[var(--cream)] px-2 py-2 text-sm outline-none focus:border-[var(--turquoise)]" />
                </label>
              </div>
            </div>

            <div className="mt-4 border-t border-[var(--line)] pt-4">
              <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
                <Users size={14} /> Huéspedes
              </p>
              <p className="font-serif-d mt-1 text-xl">
                {adults} {adults === 1 ? 'adulto' : 'adultos'}, {children} {children === 1 ? 'niño' : 'niños'}
              </p>
              <div className="mt-2">
                {stepper('Adultos', adults, setAdults, 1)}
                {stepper('Niños', children, setChildren, 0)}
              </div>
            </div>

            <button type="button" onClick={check}
              className="mt-5 w-full bg-[#2e2118] py-3.5 text-[13px] uppercase tracking-[0.28em] text-white transition hover:bg-[var(--turquoise)] active:scale-[0.99]">
              Buscar
            </button>

            {error && <p role="alert" className="mt-4 bg-[#fbeeee] px-3 py-2.5 text-sm leading-snug text-[#8a2f2f]">{error}</p>}
            {result && (
              <p role="status" className="mt-4 flex gap-2 bg-[#eaf4f1] px-3 py-2.5 text-sm leading-snug text-[#17554f]">
                <Check size={16} className="mt-0.5 shrink-0" /> {result}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Extras */}
      <section id="extras" className="bg-[var(--cream)] px-5 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1280px]">
          <p className="text-center text-[12px] uppercase tracking-[0.42em] text-[var(--turquoise)]">Experiencias</p>
          <h2 className="font-serif-d mt-3 text-center text-[clamp(2.2rem,6vw,3.8rem)] font-medium leading-tight">
            Momentos para quedarte un día más
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-[var(--brown)]/40" aria-hidden />

          <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {extras.map((extra) => (
              <article key={extra.id} className="group">
                <div className="overflow-hidden">
                  <img src={extra.img} alt={extra.alt} loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
                </div>
                <h3 className="font-serif-d mt-5 text-[26px] font-medium leading-tight">{extra.title}</h3>
                <p className="mt-2 text-[15px] font-light leading-relaxed text-[var(--muted)]">{extra.text}</p>
                <span className="mt-4 block h-px w-8 bg-[var(--turquoise)] transition-all duration-500 group-hover:w-16" aria-hidden />
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--line)] bg-[var(--cream)] px-5 py-10 sm:px-10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4">
          <span className="font-serif-d text-sm uppercase tracking-[0.42em]">Casa Brisa Azul</span>
          <button type="button" onClick={() => go('booking')}
            className="border-b border-[var(--ink)] pb-0.5 text-[12px] uppercase tracking-[0.24em] transition hover:opacity-60">
            Reservar
          </button>
        </div>
      </footer>
    </div>
  );
}
