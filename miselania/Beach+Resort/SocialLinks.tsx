import type { ReactNode } from 'react';

const socialUrls = {
  whatsapp: 'https://wa.me/520000000000',
  facebook: 'https://www.facebook.com/',
  instagram: 'https://www.instagram.com/',
  tiktok: 'https://www.tiktok.com/',
};

const links: { name: string; href: string; icon: ReactNode }[] = [
    {
      name: 'WhatsApp',
      href: socialUrls.whatsapp,
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L4 20l.9-3.8A8.5 8.5 0 1 1 20.5 11.6Z" />
        <path d="M8.2 7.6c.4-.4.8-.5 1.1-.1l1 1.6c.2.3.1.6-.2.9l-.5.5c.6 1.4 1.7 2.5 3.1 3.1l.5-.5c.3-.3.6-.4.9-.2l1.6 1c.4.3.3.7-.1 1.1-.5.6-1.2.9-1.9.8-2.7-.4-5.8-3.5-6.2-6.2-.1-.7.2-1.4.7-2Z" />
      </svg>,
    },
    {
      name: 'Facebook',
      href: socialUrls.facebook,
      icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2H7.5v3h2.7v8h3.3Z" />
      </svg>,
    },
    {
      name: 'Instagram',
      href: socialUrls.instagram,
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.7" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>,
    },
    {
      name: 'TikTok',
      href: socialUrls.tiktok,
      icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 3h3c.2 2 1.3 3.2 3.2 3.5v3a8 8 0 0 1-3.2-1v6.2a5.2 5.2 0 1 1-4.5-5.1v3.1a2.1 2.1 0 1 0 1.5 2V3Z" />
      </svg>,
    },
];

export default function SocialLinks() {
  return (
    <nav className="hotel-socials" aria-label="Redes sociales">
      {links.map(({ name, href, icon }) => (
        <a key={name} className="hotel-socials__link" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${name} (enlace de ejemplo)`}>
          {icon}
        </a>
      ))}
    </nav>
  );
}
