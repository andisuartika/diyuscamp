import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import dome4 from '../assets/products/dome4.jpg'
import tendaultralight from '../assets/products/tendaultralight.jpg'
import carrier60l from '../assets/products/carrier60l.jpg'
import sleepingbag from '../assets/products/sleepingbag.jpg'
import matrasCamping from '../assets/products/matras-camping.jpg'
import komporPortable from '../assets/products/kompor-portable.jpg'
import trackingPole from '../assets/products/tracking-pole.jpg'

const filters = [
  { id: 'all', label: 'Semua' },
  { id: 'tenda', label: 'Tenda' },
  { id: 'tas', label: 'Tas & Carrier' },
  { id: 'tidur', label: 'Perlengkapan Tidur' },
  { id: 'masak', label: 'Masak Lapangan' },
  { id: 'aksesoris', label: 'Aksesoris' },
]

const products = [
  {
    cat: 'tenda',
    catLabel: 'Tenda',
    name: 'Tenda Dome 4 Orang',
    price: 'Rp35rb/hari',
    img: dome4,
    alt: 'Tenda dome kapasitas 4 orang di tepi danau dikelilingi hutan pinus',
    specs: ['4 orang', '3.4 kg', 'Double layer'],
  },
  {
    cat: 'tenda',
    catLabel: 'Tenda',
    name: 'Tenda Ultralight 2 Orang',
    price: 'Rp25rb/hari',
    img: tendaultralight,
    alt: 'Tenda dome ultralight kapasitas 2 orang berdiri di area rerumputan',
    specs: ['2 orang', '1.8 kg'],
  },
  {
    cat: 'tas',
    catLabel: 'Tas & Carrier',
    name: 'Carrier 60 Liter',
    price: 'Rp40rb/hari',
    img: carrier60l,
    alt: 'Tas carrier gunung 60 liter warna coklat tan',
    specs: ['60L', '2.1 kg', 'Rain cover'],
  },
  {
    cat: 'tidur',
    catLabel: 'Perlengkapan Tidur',
    name: 'Sleeping Bag -5°C',
    price: 'Rp15rb/hari',
    img: sleepingbag,
    alt: 'Sleeping bag digulung rapi di depan tenda camping',
    specs: ['Suhu -5°C', '1.1 kg'],
  },
  {
    cat: 'tidur',
    catLabel: 'Perlengkapan Tidur',
    name: 'Matras Camping',
    price: 'Rp7rb/hari',
    img: matrasCamping,
    alt: 'Matras camping digulung dengan tali pengikat',
    specs: ['190x55cm', '0.4 kg'],
  },
  {
    cat: 'masak',
    catLabel: 'Masak Lapangan',
    name: 'Kompor Portable + Nesting',
    price: 'Rp15rb/hari',
    img: komporPortable,
    alt: 'Kompor lapangan portable dengan nesting panci di atas meja camping',
    specs: ['Gas kaleng', '0.6 kg', '3 pcs set'],
  },
  {
    cat: 'aksesoris',
    catLabel: 'Aksesoris',
    name: 'Trekking Pole',
    price: 'Rp15rb/hari',
    img: trackingPole,
    alt: 'Pendaki menggunakan trekking pole saat berjalan',
    specs: ['Sepasang', 'Adjustable', '0.5 kg'],
  },
]

function Products() {
  const [active, setActive] = useState('all')
  const revealRef = useReveal()

  const visible = active === 'all' ? products : products.filter((p) => p.cat === active)

  return (
    <section id="produk" className="section-alt">
      <div className="wrap">
        <div className="produk-head reveal" ref={revealRef}>
          <div>
            <div className="eyebrow"><span className="tag tag--rust">Alat Sewaan</span><span className="rule"></span></div>
            <h2 className="section-title">Pilih alatnya, tinggal angkut ke ransel</h2>
          </div>
          <div className="filters">
            {filters.map((f) => (
              <button
                key={f.id}
                className={`filter-chip${active === f.id ? ' active' : ''}`}
                onClick={() => setActive(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="produk-grid">
          {visible.map((p) => (
            <div className="produk-card" key={p.name}>
              <div className="produk-img">
                <img src={p.img} alt={p.alt} loading="lazy" decoding="async" />
                <span className="produk-price">{p.price}</span>
              </div>
              <div className="produk-body">
                <span className="cat">{p.catLabel}</span>
                <h3>{p.name}</h3>
                <div className="produk-specs">
                  {p.specs.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <a
                  className="produk-cta"
                  href={`https://wa.me/6281237833261?text=${encodeURIComponent(`Halo, saya mau sewa ${p.name}`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Gas, Sewa Ini
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
