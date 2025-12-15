import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const companyImages = {
  worldtech: [
    "/images/companies/worldtech/worldtech4.jpg",
    "/images/companies/worldtech/worldtech1.jpg",
    "/images/companies/worldtech/worldtech2.jpg",
    "/images/companies/worldtech/worldtech5.jpg",
    "/images/companies/worldtech/worldtech3.jpg",

  ],
  codechum: [
    "/images/companies/codechum/codechum4.jpg",
    "/images/companies/codechum/codechum1.jpg",
    "/images/companies/codechum/codechum2.jpg",
    "/images/companies/codechum/codechum3.jpg",
    "/images/companies/codechum/codechum5.jpg",
    "/images/companies/codechum/codechum6.jpg",
    "/images/companies/codechum/codechum7.jpg",
    "/images/companies/codechum/codechum8.jpg",


  ],
  rivan: [
    "/images/companies/rivan/rivan1.jpg",
    "/images/companies/rivan/rivan2.jpg",
    "/images/companies/rivan/rivan3.jpg",
    "/images/companies/rivan/rivan4.jpg",
    "/images/companies/rivan/rivan5.jpg",
    "/images/companies/rivan/rivan6.jpg",
    "/images/companies/rivan/rivan7.jpg",
    "/images/companies/rivan/rivan8.jpg",
    "/images/companies/rivan/rivan9.jpg",
    "/images/companies/rivan/rivan10.jpg",


  ],
  mata: [
    "/images/companies/mata/mata1.jpg",
    "/images/companies/mata/mata4.jpg",
    "/images/companies/mata/mata6.jpg",
    "/images/companies/mata/mata3.jpg",
    "/images/companies/mata/mata5.jpg",
    "/images/companies/mata/mata2.jpg",


  ],
  tagbilaran911: [
    "/images/companies/tarsier/tagbilaran0.jpg",
    "/images/companies/tarsier/tagbilaran1.jpg",
    "/images/companies/tarsier/tagbilaran2.jpg",
    "/images/companies/tarsier/tagbilaran3.jpg",
    "/images/companies/tarsier/tagbilaran4.jpg",
    "/images/companies/tarsier/tagbilaran5.jpg",


  ],
};

export default function CompanyDetails() {
  const { id } = useParams();
  const images = companyImages[id];
  const [activeIndex, setActiveIndex] = useState(null);

  // 🔥 Reset modal when company changes
  useEffect(() => {
    setActiveIndex(null);
  }, [id]);

  // ⌨️ ESC + Arrow navigation
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      }

      if (e.key === "ArrowLeft") {
        setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
      }

      if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, images]);

  if (!images) {
    return <h2>Company not found</h2>;
  }

  const prevImage = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <section className="container">
      <h2>{id.toUpperCase()}</h2>

      <div className="masonry">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            onClick={() => setActiveIndex(i)}
            style={{ cursor: "pointer" }}
          />
        ))}
      </div>

      {activeIndex !== null && (
        <div className="modal" onClick={() => setActiveIndex(null)}>
          <button className="nav-btn prev-btn" onClick={prevImage}>‹</button>

          <img src={images[activeIndex]} alt="" />

          <button className="nav-btn next-btn" onClick={nextImage}>›</button>
        </div>
      )}
    </section>
  );
}
