export default function Home() {
  return (
    <section className="home-hero">
      <div className="hero-content">
        <h1> My Travel Portfolio</h1>
        <p>
          Welcome! This portfolio reflects on my educational tour experiences in Cebu and Bohol, where visiting various companies connected to my field offered valuable lessons beyond the classroom. Through my travel journals, photographs, and certifications, I contemplate the growth and insights gained, appreciating how these moments have shaped my academic journey and personal development.
        </p>
        <div className="hero-buttons">
          <a href="/companies" className="btn primary-btn">Explore Companies</a>
          <a href="/gallery" className="btn secondary-btn">View Gallery</a>
        </div>
      </div>
      <div className="hero-image">
        <img 
          src="/images/hero-travel.jpg" 
          alt="Scenic travel view" 
          loading="lazy" 
        />
      </div>
    </section>
  );
}
