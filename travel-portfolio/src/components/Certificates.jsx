const certificates = [
  { id: 1, src: "/images/certificate.jpg", desc: "World of Adventures Travel and Tours Certificate" },
];

export default function Certificates() {
  return (
    <section>
      <h2>Certificates</h2>
      <div className="photos-grid">
        {certificates.map(cert => (
          <div key={cert.id} className="photo-card">
            <img src={cert.src} alt={cert.desc} width="250" />
            <p>{cert.desc}</p>
          </div>
        ))}
    </div>
    </section>
  );
}
