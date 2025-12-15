import { Link } from "react-router-dom";

const companies = [
  {
    id: "worldtech",
    name: "WorldTech Information Solutions, Inc.",
    cover: "/images/companies/worldtechlogo.jpg",
    description: "IT solutions and innovation",
  },
  {
    id: "codechum",
    name: "Codechum",
    cover: "/images/companies/codechumlogo.jpg",
    description: "Programming education platform",
  },
  {
    id: "rivan",
    name: "Rivan IT Cebu",
    cover: "/images/companies/rivanlogo.jpg",
    description: "IT services and solutions",
  },
  {
    id: "mata",
    name: "Mata Technologies, Inc.",
    cover: "/images/companies/matalogo.jpg",
    description: "Technology-driven solutions",
  },
  {
    id: "tagbilaran911",
    name: "Tagbilaran Cty Command Center (CDDMO)",
    cover: "/images/companies/tagbilaranlogo.jpg",
    description: "Emergency management and monitoring",
  },
];

export default function CompanyList() {
  return (
    <section className="container">
      <h2>Partner Companies</h2>

      <div className="card-grid">
        {companies.map((c) => (
          <Link
            key={c.id}
            to={`/companies/${c.id}`}
            className="image-card"
          >
            <img src={c.cover} alt={c.name} />
            <div className="overlay">
              <h3>{c.name}</h3>
              <p>{c.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
