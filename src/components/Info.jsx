import { useReveal } from "../hooks/useReveal";
import about1 from "../assets/about/about1.JPG";
import about2 from "../assets/about/about2.jpg";

const values = [
  {
    icon: <path d="M9 12l2 2 4-4" />,
    extra: <circle cx="12" cy="12" r="9" />,
    title: "Dicek Lagi Tiap Balik",
    desc: "Abis dipake langsung dicuci & diperiksa, jadi pas nyampe ke tanganmu selalu kondisi oke.",
  },
  {
    icon: <rect x="3" y="7" width="18" height="13" rx="2" />,
    extra: <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />,
    title: "Harga Nggak Ngumpet-Ngumpet",
    desc: "Tinggal liat di tiap produk, segitu ya segitu. Nggak ada biaya siluman pas checkout.",
  },
  {
    icon: <path d="M3 12h4l3 8 4-16 3 8h4" />,
    title: "Order Tinggal Chat",
    desc: "Bilang aja lewat WhatsApp, kami siapin alatnya dan konfirmasi sebelum hari kamu berangkat.",
  },
  {
    icon: <path d="M3 11l9-7 9 7" />,
    extra: <path d="M5 10v10h14V10" />,
    title: "Bisa Diantar, Se-Buleleng",
    desc: "Males mampir? Tinggal kabarin titik kumpulnya, biar kami yang anter alatnya.",
  },
];

function Info() {
  const revealRef = useReveal();

  return (
    <section id="tentang">
      <div className="wrap about-grid reveal" ref={revealRef}>
        <div className="about-photos">
          <img
            className="p1"
            src={about1}
            alt="Pendaki Diyus Camp beristirahat di jalur berkabut sambil membawa carrier sewaan"
            loading="lazy"
            decoding="async"
          />
          <img
            className="p2"
            src={about2}
            alt="Rombongan penyewa Diyus Camp berkumpul malam hari sebelum mendaki"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <span className="tag tag--rust">Cerita Kami</span>
            <span className="rule"></span>
          </div>
          <h2 className="section-title">
            Kami rawat alatnya kayak punya sendiri, biar kamu tinggal pake
          </h2>
          <p>
            Awalnya cuma segerombolan anak yang bosen gantian pinjem alat sesama
            temen kadang rusak, kadang ilang, ribet. Dari situ Diyus Camp lahir
            tahun 2019. Sampe sekarang tiap alat yang balik selalu kami cuci,
            cek satu-satu, baru disewain lagi. Jadi pas kamu bawa naik, alatnya
            beneran siap diajak jalan jauh.
          </p>
          <div className="value-row">
            {values.map((v) => (
              <div className="value-card" key={v.title}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {v.icon}
                  {v.extra}
                </svg>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Info;
