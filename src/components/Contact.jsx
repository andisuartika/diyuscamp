import { useReveal } from '../hooks/useReveal'

function Contact() {
  const revealRef = useReveal()

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const nama = form.nama.value.trim()
    const hp = form.hp.value.trim()
    const tanggal = form.tanggal.value
    const produkPilih = form.produkPilih.value
    const pesan = form.pesan.value.trim()

    const lines = [
      `Halo Diyus Camp, saya mau nanya-nanya sewa alat:`,
      `Nama: ${nama}`,
      `No. WhatsApp: ${hp}`,
      tanggal ? `Mau Sewa Kapan: ${tanggal}` : null,
      `Butuh Alat: ${produkPilih}`,
      pesan ? `Cerita: ${pesan}` : null,
    ].filter(Boolean)

    const waUrl = `https://wa.me/6281237833261?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(waUrl, '_blank', 'noopener,noreferrer')

    const btn = form.querySelector('button[type=submit]')
    btn.textContent = 'Sip, dibuka di WhatsApp ✓'
    btn.style.background = 'var(--moss)'
  }

  return (
    <section id="kontak" className="kontak">
      <svg className="hero-topo" viewBox="0 0 1200 500" preserveAspectRatio="none" style={{ opacity: 0.18 }}>
        <g fill="none" stroke="#7C9673" strokeWidth="1">
          <path d="M-50 400 Q 200 340 400 390 T 900 360 T 1300 410" />
          <path d="M-50 440 Q 220 380 420 430 T 920 400 T 1300 450" />
        </g>
      </svg>
      <div className="wrap kontak-grid reveal" ref={revealRef}>
        <div>
          <div className="eyebrow"><span className="tag tag--light">Ngobrol Dulu</span><span className="rule"></span></div>
          <h2 className="section-title">Udah niat naik? Mampir dulu ke basecamp kami</h2>
          <p className="lead">Boleh dateng langsung buat cek langsung kondisi alatnya, atau males keluar rumah? Chat aja duluan buat mastiin alatnya masih available pas tanggal kamu naik.</p>

          <div className="info-list">
            <div className="info-item">
              <span className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div><strong>Alamat</strong><p>Jl. Ratna 3-9, Banyuasri, Kec. Buleleng, Kabupaten Buleleng, Bali 81116</p></div>
            </div>
            <div className="info-item">
              <span className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </span>
              <div><strong>Jam Operasional</strong><p>Setiap hari, 08.00 – 21.00 WITA · Booking online 24 jam</p></div>
            </div>
            <div className="info-item">
              <span className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 20l1.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
                </svg>
              </span>
              <div><strong>WhatsApp / Telepon</strong><p>0812-3783-3261</p></div>
            </div>
          </div>

          <div className="social-row">
            <a className="social-link" href="https://www.instagram.com/diyuscamp/" target="_blank" rel="noreferrer" aria-label="Instagram Diyus Camp">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
              <span>@diyuscamp</span>
            </a>
          </div>

          <div className="map-embed">
            <iframe
              title="Lokasi Diyus Camp"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d246.8660064488399!2d115.08302516517963!3d-8.116130440598798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sid!4v1787630533754!5m2!1sen!2sid"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <form className="form-card" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="nama">Nama</label>
              <input id="nama" name="nama" type="text" placeholder="Nama lengkap" required />
            </div>
            <div className="field">
              <label htmlFor="hp">No. WhatsApp</label>
              <input id="hp" name="hp" type="tel" placeholder="08xx-xxxx-xxxx" required />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="tanggal">Mau Sewa Kapan</label>
              <input id="tanggal" name="tanggal" type="date" />
            </div>
            <div className="field">
              <label htmlFor="produkPilih">Butuh Alat Apa</label>
              <select id="produkPilih" name="produkPilih">
                <option>Tenda</option>
                <option>Tas & Carrier</option>
                <option>Perlengkapan Tidur</option>
                <option>Masak Lapangan</option>
                <option>Belum kepikiran, mau nanya-nanya dulu</option>
              </select>
            </div>
          </div>
          <div className="field" style={{ marginBottom: '16px' }}>
            <label htmlFor="pesan">Cerita Sedikit</label>
            <textarea id="pesan" name="pesan" placeholder="Contoh: Mau sewa 3 hari buat naik Gunung Batur, rombongan 4 orang"></textarea>
          </div>
          <button type="submit" className="btn btn-primary">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
            Kirim, Yuk Diproses
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
