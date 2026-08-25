import heroImg from "../assets/hero/hero-dome-4p.jpeg";

function Hero() {
  return (
    <section className="hero" id="hero">
      <svg
        className="hero-topo"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
      >
        <g fill="none" stroke="#7C9673" strokeWidth="1">
          <path
            d="M-50 550 Q 200 480 400 540 T 900 500 T 1300 560"
            opacity="0.5"
          />
          <path
            d="M-50 590 Q 220 520 420 580 T 920 540 T 1300 600"
            opacity="0.4"
          />
          <path
            d="M-50 630 Q 240 560 440 620 T 940 580 T 1300 640"
            opacity="0.3"
          />
          <path
            d="M-50 670 Q 260 600 460 660 T 960 620 T 1300 680"
            opacity="0.2"
          />
          <path d="M-80 60 Q 150 10 350 55 T 800 30 T 1250 70" opacity="0.25" />
          <path
            d="M-80 100 Q 170 50 370 95 T 820 70 T 1250 110"
            opacity="0.18"
          />
        </g>
      </svg>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <span className="tag tag--light">Rental Alat Sejak 2019</span>
          <h1>
            Naik Gunung
            <br />
            Nggak Usah <em>Ribet</em>
            <br />
            Beli Alat
          </h1>
          <p>
            Males keluar duit jutaan buat alat yang cuma kepake pas naik doang?
            Sewa aja di Diyus Camp — tenda, carrier, sampe kompor, semua udah
            dicek rapi tinggal angkut. Kamu fokus nikmatin jalur, sisanya biar
            kami yang urus.
          </p>
          <div className="hero-actions">
            <a href="#produk" className="btn btn-primary">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 2l1.5 4h9L18 2M3 6h18l-1.5 14a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2z" />
              </svg>
              Cek Alat Sewaan
            </a>
            <a
              href="https://wa.me/6281237833261"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 20l1.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
              </svg>
              Tanya-Tanya Dulu
            </a>
          </div>
          <div className="hero-stats">
            <span className="tag">850+ Pendaki Udah Nyoba</span>
            <span className="tag">180+ Alat Siap Gaspol</span>
            <span className="tag">Antar-Jemput Se-Buleleng</span>
          </div>
        </div>
        <div className="hero-photo">
          <div className="hero-photo-frame">
            <img
              src={heroImg}
              alt="Tenda dome berdiri di area camping saat sore hari, dikelilingi pepohonan pinus"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="hero-photo-tag">
            <span className="hole"></span>
            <strong>Tenda Dome 4P</strong>
            <span>Sewa mulai Rp25.000/hari</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
