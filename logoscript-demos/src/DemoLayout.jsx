import { useLayoutEffect, useRef } from 'react'
import logoFull from '../../src/assets/logo-full.png'
import './DemoLayout.css'

export default function DemoLayout({ name, children }) {
  const contentRef = useRef(null)

  useLayoutEffect(() => {
    const header = contentRef.current?.querySelector('[data-safe-area-sticky-top]')
    if (!header) return

    const updateHeight = () => {
      contentRef.current?.style.setProperty('--demo-site-header-height', `${header.getBoundingClientRect().height}px`)
    }
    const observer = new ResizeObserver(updateHeight)
    observer.observe(header)
    updateHeight()
    return () => observer.disconnect()
  }, [])

  return (
    <div className="demo-layout">
      <header className="demo-layout__bar">
        <nav className="demo-layout__nav" aria-label="Navegación de Logoscript">
          <a className="demo-layout__logo" href="../../#inicio" aria-label="Ir al inicio de Logoscript">
            <img src={logoFull} alt="Logoscript" />
          </a>
          <div className="demo-layout__identity">
            <span className="demo-layout__name">{name}</span>
            <span className="demo-layout__badge">Proyecto demo · Logoscript</span>
          </div>
          <a className="demo-layout__back" href="../index.html">← Volver al catálogo</a>
        </nav>
      </header>
      <div className="demo-layout__content" ref={contentRef}>{children}</div>
    </div>
  )
}
