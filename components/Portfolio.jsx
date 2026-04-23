import data from "../data/portfolio.json";

export default function Portfolio() {
  return (
    <section>
      <div className="container">
        <h2>Our Work</h2>

        <div className="grid">
          {data.map((item) => (
            <div key={item.id} className="card">
              <img src={item.image} alt={item.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}