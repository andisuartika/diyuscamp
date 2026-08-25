import { useState } from 'react'
import logoIcon from '../assets/logo-icon.png'

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header>
      <div className="nav wrap">
        <div className="brand">
          <div className="brand-mark">
            <img src={logoIcon} alt="Logo Diyus Camp" />
          </div>
          <div className="brand-name">DIYUS<span> CAMP</span></div>
        </div>
        <nav className="nav-links" style={open ? { position: 'absolute', top: '100%', left: 0, right: 0, background: '#16231C', flexDirection: 'column', padding: '20px 28px', gap: '18px', display: 'flex' } : undefined}>
          <a href="#hero" onClick={() => setOpen(false)}>Beranda</a>
          <a href="#tentang" onClick={() => setOpen(false)}>Tentang</a>
          <a href="#produk" onClick={() => setOpen(false)}>Produk</a>
          <a href="#galeri" onClick={() => setOpen(false)}>Galeri</a>
          <a href="#kontak" onClick={() => setOpen(false)}>Kontak</a>
        </nav>
        <a href="#kontak" className="btn btn-primary">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          Sewa Sekarang
        </a>
        <button className="menu-toggle" aria-label="Buka menu" onClick={() => setOpen((v) => !v)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
    </header>
  )
}

export default Header
