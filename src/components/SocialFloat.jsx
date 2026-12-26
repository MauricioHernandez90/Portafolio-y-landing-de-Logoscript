import './SocialFloat.css'

const links = [
  {
    label: 'WhatsApp de Logoscript',
    href: 'https://wa.me/524962428482',
    icon: <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />,
  },
  {
    label: 'Facebook de Logoscript',
    href: 'https://www.facebook.com/logoscript.tech',
    icon: <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V10H7.5v3h2.7v8z" />,
  },
  {
    label: 'Instagram de Logoscript',
    href: 'https://www.instagram.com/logoscriptmauricio/',
    icon: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1.2" /></>,
  },
  {
    label: 'TikTok de Logoscript',
    href: 'https://www.tiktok.com/@logoscript',
    icon: <path d="M15.7 3c.2 1.8 1.2 3 3.1 3.1v3a7.1 7.1 0 0 1-3.1-.9v6.2c0 3.2-2.1 5.2-5 5.2a5 5 0 0 1 0-10c.3 0 .6 0 .9.1v3.2a2 2 0 1 0 1 1.7V3h3.1Z" />,
  },
]

export default function SocialFloat() {
  return (
    <nav className="social-float" aria-label="Redes sociales de Logoscript">
      {links.map(({ label, href, icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="social-float__link">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">{icon}</svg>
        </a>
      ))}
    </nav>
  )
}
