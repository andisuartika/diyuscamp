function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <div className="brand">
            <div className="brand-mark">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 20l6-11 4 6 2-3 6 8H3z" />
              </svg>
            </div>
            <div className="brand-name">
              DIYUS<span> CAMP</span>
            </div>
          </div>
          <p>
            Temen naik gunung buat kamu yang di Buleleng & sekitarnya alatnya
            bersih, terawat, tinggal gaskeun.
          </p>
          <span className="tag tag--light">Buka Tiap Hari 08.00–21.00</span>
        </div>
        <div className="footer-col">
          <h4>Navigasi</h4>
          <ul>
            <li>
              <a href="#hero">Beranda</a>
            </li>
            <li>
              <a href="#tentang">Tentang Kami</a>
            </li>
            <li>
              <a href="#produk">Produk Sewa</a>
            </li>
            <li>
              <a href="#galeri">Galeri</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Kategori Alat</h4>
          <ul>
            <li>
              <a href="#produk">Tenda</a>
            </li>
            <li>
              <a href="#produk">Tas & Carrier</a>
            </li>
            <li>
              <a href="#produk">Perlengkapan Tidur</a>
            </li>
            <li>
              <a href="#produk">Masak Lapangan</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Hubungi Kami</h4>
          <ul>
            <li>0812-3783-3261</li>
            <li>
              <a
                href="https://www.instagram.com/diyuscamp/"
                target="_blank"
                rel="noreferrer"
              >
                @diyuscamp
              </a>
            </li>
            <li>Jl. Ratna 3-9, Banyuasri, Buleleng</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} Diyus Camp. All rights reserved.
        </span>
        <span>
          Build with Love by{" "}
          <a href="https://andisuartika.com" target="_blank" rel="noreferrer">
            Andi Suartika Dev.
          </a>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
