import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const locationImages = {
  cebu: [
    "/images/location/cebu/cebu1.jpg",
    "/images/location/cebu/cebu2.jpg",
    "/images/location/cebu/cebu15.jpg",
    "/images/location/cebu/cebu3.jpg",
    "/images/location/cebu/cebu4.jpg",
    "/images/location/cebu/cebu5.jpg",
    "/images/location/cebu/cebu6.jpg",
    "/images/location/cebu/cebu7.jpg",
    "/images/location/cebu/cebu8.jpg",
    "/images/location/cebu/cebu16.jpg",
    "/images/location/cebu/cebu9.jpg",
    "/images/location/cebu/cebu10.jpg",
    "/images/location/cebu/cebu11.jpg",
    "/images/location/cebu/cebu12.jpg",
    "/images/location/cebu/cebu13.jpg",
    "/images/location/cebu/cebu14.jpg",


  ],
  bohol: [
    "/images/location/bohol/bohol1.jpg",
    "/images/location/bohol/bohol23.jpg",
    "/images/location/bohol/bohol2.jpg",
    "/images/location/bohol/bohol21.jpg",
    "/images/location/bohol/bohol3.jpg",
    "/images/location/bohol/bohol4.jpg",
    "/images/location/bohol/bohol5.jpg",
    "/images/location/bohol/bohol6.jpg",
    "/images/location/bohol/bohol24.jpg",
    "/images/location/bohol/bohol7.jpg",
    "/images/location/bohol/bohol8.jpg",
    "/images/location/bohol/bohol9.jpg",
    "/images/location/bohol/bohol22.jpg",
    "/images/location/bohol/bohol13.jpg",
    "/images/location/bohol/bohol10.jpg",
    "/images/location/bohol/bohol11.jpg",
    "/images/location/bohol/bohol20.jpg",
    "/images/location/bohol/bohol12.jpg",
    "/images/location/bohol/bohol14.jpg",
    "/images/location/bohol/bohol15.jpg",
    "/images/location/bohol/bohol16.jpg",
    "/images/location/bohol/bohol17.jpg",
    "/images/location/bohol/bohol18.jpg",
    "/images/location/bohol/bohol19.jpg",
  ],
};

export default function LocationGallery() {
  const { location } = useParams();
  const images = locationImages[location];
  const [activeIndex, setActiveIndex] = useState(null);

  // 🔄 Reset when location changes
  useEffect(() => {
    setActiveIndex(null);
  }, [location]);

  // ⌨️ ESC + Arrow navigation
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, images]);

  if (!images) {
    return <h2>Location not found</h2>;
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
      <h2 style={{ textTransform: "capitalize" }}>
        {location} Gallery
      </h2>

      <div className="masonry">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`${location} ${index + 1}`}
            onClick={() => setActiveIndex(index)}
            style={{ cursor: "pointer" }}
          />
        ))}
      </div>

      {activeIndex !== null && (
        <div className="modal" onClick={() => setActiveIndex(null)}>
          <button className="nav-btn prev-btn" onClick={prevImage}>‹</button>

          <img
            src={images[activeIndex]}
            alt=""
            onClick={(e) => e.stopPropagation()}
          />

          <button className="nav-btn next-btn" onClick={nextImage}>›</button>
        </div>
      )}
    </section>
  );
}
