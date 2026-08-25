import { useEffect, useState } from "react";
import { useReveal } from "../hooks/useReveal";
import gallery1 from "../assets/galleries/gallery1.JPG";
import gallery2 from "../assets/galleries/gallery2.JPG";
import gallery3 from "../assets/galleries/gallery3.jpg";
import gallery4 from "../assets/galleries/gallery4.JPG";
import gallery5 from "../assets/galleries/gallery5.JPG";
import gallery6 from "../assets/galleries/gallery6.jpg";
import gallery7 from "../assets/galleries/gallery7.jpg";

const items = [
  {
    cls: "g-item tall",
    cap: "Nunggu matahari terbit bareng-bareng",
    img: gallery1,
    alt: "Rombongan pendaki duduk menyaksikan matahari terbit dari ketinggian",
  },
  {
    cls: "g-item wide",
    cap: "Ngadem sebentar di bawah pohon",
    img: gallery2,
    alt: "Sekelompok pendaki beristirahat di bawah pohon besar saat berkabut",
  },
  {
    cls: "g-item tall",
    cap: "Acara wajib: masak-masak malam",
    img: gallery3,
    alt: "Kelompok pendaki masak dan makan bersama di malam hari dekat tenda",
  },
  {
    cls: "g-item wide",
    cap: "Mampir ke Bukit Terunyan",
    img: gallery7,
    alt: "Rombongan pendaki berfoto di Obyek Wisata Alam Mahardika Bukit Terunyan",
  },
  {
    cls: "g-item tall",
    cap: "Rebahan bentar di camp chair",
    img: gallery4,
    alt: "Penyewa bersantai di kursi lipat camping di area lapangan",
  },
  {
    cls: "g-item wide",
    cap: "Foto-foto dulu sebelum turun",
    img: gallery5,
    alt: "Rombongan besar berfoto di depan pura yang diselimuti kabut",
  },
  {
    cls: "g-item tall",
    cap: "Malam-malam masak enjoyy",
    img: gallery6,
    alt: "Pendaki menyiapkan makanan di atas kompor portable dekat tenda saat malam hari",
  },
];

function Address() {
  const revealRef = useReveal();
  const [openIndex, setOpenIndex] = useState(null);
  const [zoomed, setZoomed] = useState(false);

  const close = () => {
    setOpenIndex(null);
    setZoomed(false);
  };
  const go = (delta) => {
    setZoomed(false);
    setOpenIndex((i) => (i + delta + items.length) % items.length);
  };

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex]);

  const active = openIndex !== null ? items[openIndex] : null;

  return (
    <section id="galeri">
      <div className="wrap reveal" ref={revealRef}>
        <div className="eyebrow">
          <span className="tag tag--rust">Jejak Pendaki</span>
          <span className="rule"></span>
        </div>
        <h2 className="section-title" style={{ marginBottom: "36px" }}>
          Momen-momen dari yang udah nyewa duluan
        </h2>

        <div className="galeri-grid">
          {items.map((it, idx) => (
            <div
              className={it.cls}
              data-cap={it.cap}
              key={it.cap}
              onClick={() => setOpenIndex(idx)}
            >
              <img src={it.img} alt={it.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {active && (
        <div className="lightbox" onClick={close}>
          <button className="lightbox-close" onClick={close} aria-label="Tutup">
            ×
          </button>
          <button
            className="lightbox-nav lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Sebelumnya"
          >
            ‹
          </button>

          <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <img
              src={active.img}
              alt={active.alt}
              className={zoomed ? "zoomed" : ""}
              onClick={() => setZoomed((z) => !z)}
            />
            <p className="lightbox-cap">{active.cap}</p>
          </div>

          <button
            className="lightbox-nav lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Berikutnya"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

export default Address;
