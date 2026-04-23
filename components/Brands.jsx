import brands from "../data/brands.json";

export default function Brands() {
  return (
    <section>
      <div className="container">
        <h2>Brands We've Worked With</h2>

        <div className="brands">
          {brands.map((brand) => (
            <img key={brand.id} src={brand.logo} alt={brand.name} />
          ))}
        </div>
      </div>
    </section>
  );
}