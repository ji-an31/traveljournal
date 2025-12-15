import { Link } from "react-router-dom";

const locations = [
  {
    id: "cebu",
    name: "Cebu",
    cover: "/images/location/cebulogo.jpg",
  },
  {
    id: "bohol",
    name: "Bohol",
    cover: "/images/location/bohollogo.jpg",
  },
];

export default function Gallery() {
  return (
    <section className="container">
      <h2>Gallery Locations</h2>

      <div className="card-grid">
        {locations.map(l => (
          <Link to={`/gallery/${l.id}`} key={l.id} className="image-card">
            <img src={l.cover} alt={l.name} />
            <div className="overlay">
              <h3>{l.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
