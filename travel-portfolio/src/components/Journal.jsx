const journalEntries = [
  { id: 1, src: "/images/journal1.jpg", desc: "WorldTech Information Solutions, Inc." },
  { id: 2, src: "/images/journal2.jpg", desc: "Codechum" },
  { id: 3, src: "/images/journal3.jpg", desc: "Rivan IT Cebu" },
  { id: 4, src: "/images/journal4.jpg", desc: "Mata Technologies, Inc." },
  { id: 5, src: "/images/journal5.jpg", desc: "Tagbilaran 911" },

];

export default function Journal() {
  return (
    <section>
      <h2>Journal</h2>
      <div className="photos-grid">
        {journalEntries.map(entry => (
          <div key={entry.id} className="photo-card">
            <img src={entry.src} alt={entry.desc} width="250" />
            <p>{entry.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
